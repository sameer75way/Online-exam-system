  import express from "express";
  import cors from "cors";
  import helmet from "helmet";
  import cookieParser from "cookie-parser";

  import { env } from "./config/env";
  import { connectDatabase } from "./config/database";
  import mongoSanitize from "express-mongo-sanitize";
  import routes from "./routes";
  import { seedSuperAdmin } from "./database/seed/superAdmin";
  import { errorMiddleware } from "./middleware/error.middleware";
  import { loggerMiddleware } from "./middleware/logger.middleware";
  const app = express();

  app.use(
    cors({
      origin: "http://localhost:5173",
      credentials: true,
    })
  );

  app.use(helmet());
  app.use(express.json());

  app.use(cookieParser());

  
  
  app.use((req, _res, next) => {
    if (req.body) req.body = mongoSanitize.sanitize(req.body as Record<string, string | number | boolean | object | null | undefined>);
    if (req.params) req.params = mongoSanitize.sanitize(req.params as Record<string, string | number | boolean | object | null | undefined>) as Record<string, string>;
    next();
  });


  app.use(loggerMiddleware);

  app.use("/api", routes);

  app.use(errorMiddleware);

  const startServer = async (): Promise<void> => {
    await connectDatabase();

    await seedSuperAdmin();

    app.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT}`);
    });
  };

  startServer();