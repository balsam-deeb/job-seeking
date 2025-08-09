import express from "express";
// import {
//   getUsers,
//   getUser,
//   createUser,
//   updateUser,
//   deleteUser,
//   updatePassword,
// } from "../Controller/userControler.js";
import { getProfile, login, signup, upload } from "../Controller/authControler.js";
import protect from "../Middleware/TokenMiddleware.js";
import { getUserPoints } from "../Controller/jobController.js";

const authRoutes = express.Router()

authRoutes.post("/signup", upload.single('profileImage'), signup);
authRoutes.post("/login", login);
authRoutes.get("/profile", protect, getProfile);


export default authRoutes