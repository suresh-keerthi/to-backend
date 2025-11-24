import express from  "express";
import "./config/db.js";
import authRouter from "./routes/auth.js";
import todoRouter from "./routes/todo.js";


const app = express();
app.use(express.json());
app.use("/", authRouter);
app.use("/", todoRouter);

export default app;