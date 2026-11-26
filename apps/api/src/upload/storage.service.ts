import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { randomUUID } from "crypto";
import { extname, join } from "path";
import { writeFile, unlink, mkdir } from "fs/promises";

export interface StorageResult {
  key: string;
  url: string;
}

@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);
  private readonly storageType: "local" | "s3";
  private readonly uploadDir: string;
  private s3Client?: S3Client;
  private s3Bucket?: string;
  private s3PublicUrl?: string;

  constructor(private readonly config: ConfigService) {
    this.storageType = this.config.get<"local" | "s3">("upload.storage")!;
    this.uploadDir = this.config.get<string>("upload.dir")!;

    if (this.storageType === "s3") {
      const s3Config = {
        region: this.config.get<string>("upload.s3.region")!,
        credentials: {
          accessKeyId: this.config.get<string>("upload.s3.accessKeyId")!,
          secretAccessKey: this.config.get<string>("upload.s3.secretAccessKey")!,
        },
        ...(this.config.get<string>("upload.s3.endpoint")
          ? {
              endpoint: this.config.get<string>("upload.s3.endpoint"),
              forcePathStyle: true,
            }
          : {}),
      };
      this.s3Client = new S3Client(s3Config);
      this.s3Bucket = this.config.get<string>("upload.s3.bucket")!;
      this.s3PublicUrl = this.config.get<string>("upload.s3.publicUrl");
      this.logger.log(`Storage configured: S3 (bucket: ${this.s3Bucket})`);
    } else {
      this.logger.log(`Storage configured: local (dir: ${this.uploadDir})`);
    }
  }

  async upload(
    file: { buffer: Buffer; originalname: string; mimetype: string },
  ): Promise<StorageResult> {
    const ext = extname(file.originalname).toLowerCase();
    const key = `${randomUUID()}${ext}`;

    if (this.storageType === "s3") {
      return this.uploadToS3(key, file.buffer, file.mimetype);
    }
    return this.uploadToLocal(key, file.buffer);
  }

  async delete(key: string): Promise<void> {
    if (this.storageType === "s3") {
      return this.deleteFromS3(key);
    }
    return this.deleteFromLocal(key);
  }

  private async uploadToS3(
    key: string,
    buffer: Buffer,
    contentType: string,
  ): Promise<StorageResult> {
    await this.s3Client!.send(
      new PutObjectCommand({
        Bucket: this.s3Bucket,
        Key: key,
        Body: buffer,
        ContentType: contentType,
      }),
    );

    const url = this.s3PublicUrl
      ? `${this.s3PublicUrl}/${key}`
      : `https://${this.s3Bucket}.s3.${this.config.get<string>("upload.s3.region")}.amazonaws.com/${key}`;

    this.logger.debug(`Uploaded to S3: ${key}`);
    return { key, url };
  }

  private async deleteFromS3(key: string): Promise<void> {
    await this.s3Client!.send(
      new DeleteObjectCommand({
        Bucket: this.s3Bucket,
        Key: key,
      }),
    );
    this.logger.debug(`Deleted from S3: ${key}`);
  }

  private async uploadToLocal(
    key: string,
    buffer: Buffer,
  ): Promise<StorageResult> {
    await mkdir(this.uploadDir, { recursive: true });
    const filePath = join(this.uploadDir, key);
    await writeFile(filePath, buffer);
    this.logger.debug(`Uploaded to local: ${key}`);
    return { key, url: `/uploads/${key}` };
  }

  private async deleteFromLocal(key: string): Promise<void> {
    const filePath = join(this.uploadDir, key);
    try {
      await unlink(filePath);
      this.logger.debug(`Deleted from local: ${key}`);
    } catch {
      this.logger.warn(`Failed to delete local file: ${key}`);
    }
  }
}
