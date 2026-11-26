import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import authConfig from "../config/auth.config";
import databaseConfig from "../config/database.config";
import resendConfig from "../config/resend.config";
import uploadConfig from "../config/upload.config";
import aiConfig from "../config/ai.config";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [authConfig, databaseConfig, resendConfig, uploadConfig, aiConfig],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const url = config.get<string>("database.url");
        const ssl = config.get("database.ssl");

        return {
          type: "postgres" as const,
          ...(url
            ? { url }
            : {
                host: config.get<string>("database.host"),
                port: config.get<number>("database.port"),
                username: config.get<string>("database.username"),
                password: config.get<string>("database.password"),
                database: config.get<string>("database.database"),
              }),
          ssl: ssl || false,
          autoLoadEntities: true,
          synchronize: false,
        };
      },
    }),
  ],
})
export class DatabaseModule {}
