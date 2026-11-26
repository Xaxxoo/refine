import "dotenv/config";
import { DataSource, DataSourceOptions } from "typeorm";

const databaseUrl = process.env.DATABASE_URL;
const isProduction = process.env.NODE_ENV === "production";

const baseOptions: DataSourceOptions = databaseUrl
  ? {
      type: "postgres",
      url: databaseUrl,
      ssl: isProduction ? { rejectUnauthorized: false } : false,
      entities: ["src/**/*.entity.ts"],
      migrations: ["src/migrations/*.ts"],
    }
  : {
      type: "postgres",
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT ?? "5432", 10),
      username: process.env.DB_USERNAME || "postgres",
      password: process.env.DB_PASSWORD || "postgres",
      database: process.env.DB_DATABASE || "refine_dev",
      entities: ["src/**/*.entity.ts"],
      migrations: ["src/migrations/*.ts"],
    };

export default new DataSource(baseOptions);
