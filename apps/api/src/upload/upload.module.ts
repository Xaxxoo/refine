import { Module } from "@nestjs/common";
import { MulterModule } from "@nestjs/platform-express";
import { TypeOrmModule } from "@nestjs/typeorm";
import { memoryStorage } from "multer";
import { User } from "../users/entities/user.entity";
import { UserPhoto } from "./entities/user-photo.entity";
import { UploadService } from "./upload.service";
import { UploadController } from "./upload.controller";
import { StorageService } from "./storage.service";

const ALLOWED_MIMES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
];

@Module({
  imports: [
    TypeOrmModule.forFeature([User, UserPhoto]),
    MulterModule.register({
      storage: memoryStorage(),
      fileFilter: (_req: any, file: any, cb: any) => {
        if (ALLOWED_MIMES.includes(file.mimetype)) {
          cb(null, true);
        } else {
          cb(new Error("Only JPEG, PNG, GIF, and WebP images are allowed"), false);
        }
      },
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    }),
  ],
  controllers: [UploadController],
  providers: [UploadService, StorageService],
})
export class UploadModule {}
