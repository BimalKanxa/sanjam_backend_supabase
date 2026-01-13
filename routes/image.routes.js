import express from "express";
import { upload } from "../utils/upload.js";
import { uploadImage, getImages, deleteImage } from "../controllers/image.controller.js";

const router = express.Router();

router.post("/upload", upload.single("image"), uploadImage);
router.get("/", getImages);
router.delete("/delete", deleteImage); 

export default router;
