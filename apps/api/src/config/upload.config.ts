import { registerAs } from "@nestjs/config";

export default registerAs("upload", () => ({
  dir: process.env.UPLOAD_DIR || "uploads",
  storage: (process.env.UPLOAD_STORAGE || "local") as "local" | "s3",
  s3: {
    bucket: process.env.S3_BUCKET || "",
    region: process.env.S3_REGION || "us-east-1",
    accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "",
    endpoint: process.env.S3_ENDPOINT || undefined,
    publicUrl: process.env.S3_PUBLIC_URL || undefined,
  },
}));
