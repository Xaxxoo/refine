import { registerAs } from "@nestjs/config";

export default registerAs("database", () => {
  const databaseUrl = process.env.DATABASE_URL;
  const isProduction = process.env.NODE_ENV === "production";

  if (databaseUrl) {
    const url = new URL(databaseUrl);
    return {
      host: url.hostname,
      port: parseInt(url.port || "5432", 10),
      username: url.username,
      password: url.password,
      database: url.pathname.replace(/^\//, ""),
      url: databaseUrl,
      ssl: isProduction ? { rejectUnauthorized: false } : false,
    };
  }

  return {
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT ?? "5432", 10),
    username: process.env.DB_USERNAME || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    database: process.env.DB_DATABASE || "refine_dev",
    url: undefined as string | undefined,
    ssl: false as any,
  };
});
