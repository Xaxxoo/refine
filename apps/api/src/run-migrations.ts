import { DataSource, DataSourceOptions } from "typeorm";

async function runMigrations() {
  const databaseUrl = process.env.DATABASE_URL;
  const isProduction = process.env.NODE_ENV === "production";

  const options: DataSourceOptions = databaseUrl
    ? {
        type: "postgres",
        url: databaseUrl,
        ssl: isProduction ? { rejectUnauthorized: false } : false,
        migrations: [__dirname + "/migrations/*.js"],
      }
    : {
        type: "postgres",
        host: process.env.DB_HOST || "localhost",
        port: parseInt(process.env.DB_PORT ?? "5432", 10),
        username: process.env.DB_USERNAME || "postgres",
        password: process.env.DB_PASSWORD || "postgres",
        database: process.env.DB_DATABASE || "refine_dev",
        migrations: [__dirname + "/migrations/*.js"],
      };

  const dataSource = new DataSource(options);

  try {
    await dataSource.initialize();
    console.log("Running migrations...");

    const migrations = await dataSource.runMigrations();
    if (migrations.length === 0) {
      console.log("No pending migrations.");
    } else {
      console.log(`Applied ${migrations.length} migration(s):`);
      for (const m of migrations) {
        console.log(`  - ${m.name}`);
      }
    }
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  } finally {
    await dataSource.destroy();
  }
}

runMigrations();
