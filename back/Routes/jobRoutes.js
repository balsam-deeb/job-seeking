import express from "express";
import {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
  applyForJob,
  updateApplicantStatus,
  searchJobsByLocation,
  getEmployerJobs,
  getJobApplicants,
  getJobApplicantStats,
  getPersonalizedJobs,
  getUserPoints,
  getPointsLeaderboard,
  getCompletedJobs,
  getAppliedJobs,
  withdrawApplication,
  rateApplicant,
  getEmployerJobsFAdmin,
  countJopCategory,
  // getRecommendedJobs,
} from "../Controller/jobController.js";
import protect from "../Middleware/TokenMiddleware.js";
import isAdmin from "../Middleware/isAdminMiddleware.js";

const jobRoutes = express.Router();


// Personalized job routes
jobRoutes.get("/personalized", protect, getPersonalizedJobs); // Get personalized jobs for user
// jobRoutes.get("/recommended/:userId", protect, getRecommendedJobs); // Get recommended jobs for user

jobRoutes.get("/category-counts", countJopCategory);



// Points system routes
jobRoutes.get("/points", protect, getUserPoints); // Get user points
jobRoutes.get("/points/leaderboard", getPointsLeaderboard); // Get points leaderboard



// بجبلي الأعمال يلي أنهاها
jobRoutes.get("/completed-jobs",protect, getCompletedJobs);

// عرض كل الأعمال يلي مقدم عليها بكل حالاتها
jobRoutes.get("/applied-jobs",protect, getAppliedJobs);


jobRoutes.get("/employer",protect, getEmployerJobs); // Employer jobs


// Basic job routes
jobRoutes.post("/", protect, createJob); // Create new job
jobRoutes.get("/", getAllJobs); // Get all jobs
jobRoutes.get("/:id", getJobById); // Get job by ID
jobRoutes.put("/:id", protect, updateJob); // Update job
jobRoutes.delete("/:id", protect, deleteJob); // Delete job

// Job application routes
jobRoutes.post("/:jobId/apply", protect, applyForJob); // Apply for job
jobRoutes.put("/:jobId/applicants/:userId/status", protect, updateApplicantStatus); // Update applicant status

// Search and filter routes
jobRoutes.get("/search/location", searchJobsByLocation); // Search by location
jobRoutes.get("/employer/:employerId",protect,isAdmin, getEmployerJobsFAdmin); // Employer jobs

// Applicant management routes
jobRoutes.get("/:jobId/applicants", protect, getJobApplicants); // Get job applicants
jobRoutes.get("/:jobId/applicants/stats", protect, getJobApplicantStats); // Get applicant statistics






// حذف طلب على وظيفة و لكن إذا كان pending
jobRoutes.delete("/:jobId/withdraw", protect, withdrawApplication);

//تقيم عمل الوظيفة إذا كانت حالتها complite
jobRoutes.put("/job/rate/:jobId/:applicantId", protect, rateApplicant);


export default jobRoutes; 