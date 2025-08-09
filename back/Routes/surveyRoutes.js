import express from "express";
import protect from "../Middleware/TokenMiddleware.js";
import { isEmployer, isSeeker, isAdmin, isEmployerOrAdmin } from "../Middleware/roleMiddleware.js";
import {
  createSurvey,
  getEmployerSurveys,
  getAvailableSurveys,
  getSurveyById,
  submitSurveyResponse,
  getSurveyStatistics,
  getAllSurveysStatistics,
  updateSurveyStatus,
  deleteSurvey,
} from "../Controller/surveyController.js";

const router = express.Router();

// Routes للـ Employer
router.post("/create", protect, isEmployer, createSurvey);
router.get("/employer", protect, isEmployer, getEmployerSurveys);
router.get("/statistics/:surveyId", protect, isEmployer, getSurveyStatistics);
router.put("/status/:surveyId", protect, isEmployer, updateSurveyStatus);
router.delete("/:surveyId", protect, isEmployer, deleteSurvey);

// Routes للـ Seeker
router.get("/available", protect, isSeeker, getAvailableSurveys);
router.get("/:surveyId", protect, getSurveyById);
router.post("/:surveyId/respond", protect, isSeeker, submitSurveyResponse);

// Routes للـ Admin
router.get("/admin/statistics", protect, isAdmin, getAllSurveysStatistics);

export default router; 