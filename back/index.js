import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import userRoutes from "./Routes/userRoute.js";
import cors from "cors"
import authRoutes from "./Routes/authRoutes.js";
import jobRoutes from "./Routes/jobRoutes.js";
import adminRoutes from "./Routes/adminRoute.js";
import surveyRoutes from "./Routes/surveyRoutes.js";

dotenv.config();
const app = express();
app.use(bodyParser.json());
app.use(cors());


const port = process.env.PORT || 3001;
const data = process.env.data;

mongoose
  .connect(data)
  .then(() => {
    console.log("Data Connected successfully");
    app.listen(port, () => {
      console.log(`Server Work On Port ${port}`);
      console.log(`http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });





  

app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/surveys", surveyRoutes);
