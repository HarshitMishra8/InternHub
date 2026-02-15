import express from "express";
import { getRecommendedJobs, getJobMatch } from "../controllers/recommendation.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";

const router = express.Router();

router.get("/", isAuthenticated, getRecommendedJobs);
router.get("/match/:id", isAuthenticated, getJobMatch);

export default router;
