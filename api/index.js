import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import imageRoutes from "../routes/image.routes.js";


const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/images", imageRoutes);

const PORT = process.env.PORT || 8000;

if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
  });
}

export default app;
