import express from "express";
import protect from "../Middleware/TokenMiddleware.js";
import { adminSee, getEmployers, getMonthlyCommission, toggleApproval } from "../Controller/adminController.js";
import isAdmin from "../Middleware/isAdminMiddleware.js";

const adminRoutes = express.Router();

//عرض كل الحسابات يلي بقدمو خدمة
adminRoutes.get("/getEmployers", protect,isAdmin, getEmployers);

// تغير حالة ال employer مشترك أو لا
adminRoutes.patch("/users/:userId/approve",protect,isAdmin, toggleApproval);

// الدخل الشهري
adminRoutes.get("/commission",protect, getMonthlyCommission);


adminRoutes.get("/adminSee", protect, adminSee);

export default adminRoutes; 

