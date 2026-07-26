import express from "express";
import authRouter from "./routes/auth.js";
import { envVariables } from "./config/env.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).json({
    message: "HTTP backend is running",
    routes: {
      signup: "POST /auth/signup",
      signin: "POST /auth/signin",
      currentUser: "GET /auth/me",
      health: "GET /health",
    },
  });
});

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/auth", authRouter);

app.use(errorHandler);

app.listen(envVariables.PORT, () => {
  console.log(`Server started on port ${envVariables.PORT}`);
});
