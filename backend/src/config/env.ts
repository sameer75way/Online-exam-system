import dotenv from "dotenv";

dotenv.config();

interface EnvConfig {
  PORT: number;
  MONGO_URI: string;

  JWT_ACCESS_SECRET: string;
  JWT_REFRESH_SECRET: string;

  ACCESS_TOKEN_EXPIRY: string;
  REFRESH_TOKEN_EXPIRY: string;

  SUPERADMIN_EMAIL: string;
  SUPERADMIN_PASSWORD: string;
  SUPERADMIN_NAME: string;

  SMTP_HOST: string;
  SMTP_PORT: number;
  SMTP_USER: string;
  SMTP_PASS: string;
}

export const env: EnvConfig = {
  PORT: Number(process.env.PORT),

  MONGO_URI: process.env.MONGO_URI as string,

  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET as string,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET as string,

  ACCESS_TOKEN_EXPIRY: process.env.ACCESS_TOKEN_EXPIRY as string,
  REFRESH_TOKEN_EXPIRY: process.env.REFRESH_TOKEN_EXPIRY as string,

  SUPERADMIN_EMAIL: process.env.SUPERADMIN_EMAIL as string,
  SUPERADMIN_PASSWORD: process.env.SUPERADMIN_PASSWORD as string,
  SUPERADMIN_NAME: process.env.SUPERADMIN_NAME as string,

  SMTP_HOST: process.env.SMTP_HOST as string,
  SMTP_PORT: Number(process.env.SMTP_PORT),
  SMTP_USER: process.env.SMTP_USER as string,
  SMTP_PASS: process.env.SMTP_PASS as string,
};