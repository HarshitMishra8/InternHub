import express from "express";
import { uploadResume, analyzeResume, getResumeAnalysis } from "../controllers/resume.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import { singleUpload } from "../middlewares/multer.js";

const router = express.Router();

router.post("/upload", isAuthenticated, singleUpload, uploadResume);
router.post("/analyze", isAuthenticated, analyzeResume);
router.get("/analysis", isAuthenticated, getResumeAnalysis);

export default router;
