import mongoose from "mongoose";
import dotenv from "dotenv";
import Survey from "./Models/SurveyModel.js";
import User from "./Models/UserModel.js";
import SurveyResponse from "./Models/SurveyResponseModel.js";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.data);
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection error:", error);
    process.exit(1);
  }
};

const seedSurveyData = async () => {
  try {
    // جلب جميع أصحاب العمل
    const employers = await User.find({ role: "employer" });
    if (!employers || employers.length === 0) {
      console.log("No employer found. Please create an employer account first.");
      return;
    }

    // حذف الاستبيانات الموجودة
    await Survey.deleteMany({});

    // Generate large and diverse English surveys
    const sampleSurveys = [];
    const surveyTitles = [
      "Employee Satisfaction Survey", "Training Needs Assessment", "Service Quality Feedback", "Workplace Safety Evaluation", "Remote Work Experience", "Technology Usage Survey", "Team Collaboration Feedback", "Career Development Interests", "Health and Wellness Survey", "Diversity and Inclusion Assessment"
    ];
    const surveyDescriptions = [
      "Help us improve by sharing your honest feedback.",
      "We want to understand your needs and preferences.",
      "Your opinion matters for our continuous improvement.",
      "Please answer the following questions about your experience.",
      "This survey is anonymous and confidential."
    ];
    const questionBank = [
      { type: "number", question: "How many years of experience do you have?", required: true },
      { type: "radio", question: "What is your highest education level?", options: ["High School", "Diploma", "Bachelor's", "Master's", "PhD"], required: true },
      { type: "checkbox", question: "Which skills do you possess?", options: ["Communication", "Teamwork", "Problem Solving", "Leadership", "Technical", "Creativity"], required: false },
      { type: "text", question: "Describe your ideal work environment.", required: false },
      { type: "radio", question: "How satisfied are you with your current job?", options: ["Very Satisfied", "Satisfied", "Neutral", "Dissatisfied", "Very Dissatisfied"], required: true },
      { type: "checkbox", question: "Which benefits are most important to you?", options: ["Health Insurance", "Flexible Hours", "Remote Work", "Bonuses", "Training"], required: false },
      { type: "number", question: "How many hours do you work per week?", required: true },
      { type: "text", question: "What suggestions do you have for management?", required: false },
      { type: "radio", question: "Do you feel valued at work?", options: ["Always", "Often", "Sometimes", "Rarely", "Never"], required: true },
      { type: "checkbox", question: "Which tools do you use daily?", options: ["Email", "Chat", "Project Management", "Video Calls", "Cloud Storage"], required: false },
      { type: "number", question: "What is your expected monthly salary?", required: true },
      { type: "text", question: "Share a positive experience you had at work.", required: false },
      { type: "radio", question: "Would you recommend our company to others?", options: ["Yes", "No", "Maybe"], required: true },
      { type: "checkbox", question: "Which training topics interest you?", options: ["Leadership", "Technical Skills", "Soft Skills", "Languages", "Time Management"], required: false },
      { type: "text", question: "What challenges do you face in your role?", required: false }
    ];
    const allCategories = ["care", "restaurant", "shop", "delivery", "office", "it", "health", "education", "logistics", "finance"];
    for (let i = 0; i < 15; i++) {
      // Pick random title, description, and 5-8 random questions
      const title = surveyTitles[Math.floor(Math.random() * surveyTitles.length)] + (i+1);
      const description = surveyDescriptions[Math.floor(Math.random() * surveyDescriptions.length)];
      const shuffledQuestions = questionBank.sort(() => 0.5 - Math.random());
      const questions = shuffledQuestions.slice(0, Math.floor(Math.random()*4)+5).map((q, idx) => ({...q, order: idx+1}));
      // Pick 1-3 random categories
      const shuffledCats = allCategories.sort(() => 0.5 - Math.random());
      const targetSeekers = shuffledCats.slice(0, Math.floor(Math.random()*3)+1);
      // اختر صاحب عمل عشوائي لكل استبيان
      const employer = employers[Math.floor(Math.random() * employers.length)];
      sampleSurveys.push({
        title,
        description,
        employer: employer._id,
        questions,
        targetSeekers,
        isActive: true,
        expiresAt: new Date(Date.now() + (20 + Math.floor(Math.random()*60)) * 24 * 60 * 60 * 1000),
        fillDuration: 5 + Math.floor(Math.random()*6),
        price: 1 + Math.floor(Math.random()*5)
      });
    }

    // حفظ الاستبيانات
    const savedSurveys = await Survey.insertMany(sampleSurveys);

    console.log("✅ Survey data seeded successfully!");
    console.log(`📊 Created ${savedSurveys.length} surveys`);
    
    savedSurveys.forEach((survey, index) => {
      console.log(`${index + 1}. ${survey.title} - ${survey.questions.length} questions`);
    });

    // توليد بيانات إجابات عشوائية على الاستبيانات
    const seekers = await User.find({ role: "seeker" });
    let totalResponses = 0;
    for (const survey of savedSurveys) {
      // لكل استبيان، اختر عدد عشوائي من الباحثين (10-30)
      const shuffledSeekers = seekers.sort(() => 0.5 - Math.random());
      const numRespondents = 10 + Math.floor(Math.random() * 21); // 10-30
      const respondents = shuffledSeekers.slice(0, numRespondents);
      for (const seeker of respondents) {
        const answers = survey.questions.map(q => {
          let answer = {};
          if (q.type === "number") {
            answer = { number: Math.floor(Math.random()*20)+1 };
          } else if (q.type === "text") {
            answer = { text: "Sample answer for: " + q.question };
          } else if (q.type === "radio") {
            const opt = q.options && q.options.length ? q.options[Math.floor(Math.random()*q.options.length)] : "Option 1";
            answer = { selectedOption: opt };
          } else if (q.type === "checkbox") {
            const opts = q.options && q.options.length ? q.options : ["Option 1", "Option 2", "Option 3"];
            // اختر 1-3 خيارات عشوائية
            const shuffled = opts.sort(() => 0.5 - Math.random());
            const count = 1 + Math.floor(Math.random()*Math.min(3, opts.length));
            answer = { selectedOptions: shuffled.slice(0, count) };
          }
          return {
            questionId: q._id,
            question: q.question,
            type: q.type,
            answer
          };
        });
        try {
          await SurveyResponse.create({
            survey: survey._id,
            seeker: seeker._id,
            answers,
            completedAt: new Date(Date.now() - Math.floor(Math.random()*10*24*60*60*1000)) // completed in last 10 days
          });
          totalResponses++;
        } catch (e) {
          // قد يحدث تكرار لنفس المستخدم لنفس الاستبيان (تجاهل)
        }
      }
    }
    console.log(`📝 Created ${totalResponses} survey responses for seekers!`);

  } catch (error) {
    console.error("❌ Error seeding survey data:", error);
  } finally {
    mongoose.connection.close();
    console.log("🔌 Database connection closed");
  }
};

// تشغيل seeding
connectDB().then(() => {
  seedSurveyData();
}); 