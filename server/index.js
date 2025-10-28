import express from "express";

import mongoose from "mongoose";

import cors from "cors";

import dotenv from "dotenv";

import taskRoutes from "./routes/task.route.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/tasks", taskRoutes);
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    app.listen(process.env.PORT, () =>
      console.log(`servidor en http://localhost:${process.env.PORT}`),
    );
  })
  .catch((e) => console.error(e));
