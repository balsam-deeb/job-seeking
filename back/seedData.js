import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./Models/UserModel.js";
import Job from "./Models/JopModel.js";

dotenv.config();

// Generate large and diverse English data
const sampleNames = [];
const sampleEmails = [];
const samplePhones = [];
const firstNames = [
  "John", "Emily", "Michael", "Sarah", "David", "Jessica", "Daniel", "Ashley", "Matthew", "Amanda",
  "James", "Jennifer", "Joshua", "Elizabeth", "Andrew", "Megan", "Joseph", "Lauren", "Christopher", "Hannah",
  "Ryan", "Brittany", "Nicholas", "Samantha", "Brandon", "Rachel", "Tyler", "Kayla", "Zachary", "Courtney",
  "Ethan", "Olivia", "Alexander", "Madison", "William", "Abigail", "Benjamin", "Alyssa", "Jacob", "Brianna",
  "Logan", "Hailey", "Nathan", "Alexis", "Samuel", "Victoria", "Christian", "Sydney", "Jonathan", "Morgan"
];
const lastNames = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
  "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
  "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson",
  "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores",
  "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts"
];
for (let i = 0; i < 70; i++) {
  const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
  const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
  sampleNames.push(`${fn} ${ln}`);
  sampleEmails.push(`${fn.toLowerCase()}.${ln.toLowerCase()}${i}@example.com`);
  samplePhones.push(`07${Math.floor(10000000 + Math.random() * 89999999)}`);
}

const jobTitles = [
  "Restaurant Waiter", "Delivery Driver", "Shop Assistant", "Care Worker", "Kitchen Helper", "Cashier", "House Cleaner", "Babysitter", "Gardener", "Security Guard",
  "Office Assistant", "Receptionist", "Data Entry Clerk", "Sales Representative", "Customer Service", "Maintenance Worker", "Cook", "Barista", "Waitress", "Store Clerk",
  "Warehouse Worker", "IT Support Specialist", "Marketing Coordinator", "Graphic Designer", "Software Engineer", "Project Manager", "Business Analyst", "HR Specialist", "Accountant", "Financial Advisor",
  "Event Planner", "Photographer", "Content Writer", "Translator", "Social Media Manager", "Logistics Coordinator", "Electrician", "Plumber", "Mechanic", "Driver",
  "Nurse", "Pharmacist", "Dentist", "Teacher", "Tutor", "Research Assistant", "Scientist", "Lab Technician", "Architect", "Civil Engineer"
];

const jobDescriptions = [
  "Looking for an experienced and motivated individual to join our dynamic team.",
  "Seeking a reliable and detail-oriented person for a fast-paced environment.",
  "Join our company and help us deliver excellent service to our customers.",
  "We value teamwork, dedication, and a positive attitude.",
  "The ideal candidate will have strong communication and organizational skills.",
  "Responsibilities include daily operations, customer support, and problem-solving.",
  "Competitive salary and opportunities for growth.",
  "Flexible working hours and a friendly work environment.",
  "Experience in a similar role is preferred but not required.",
  "Apply now to be part of a growing and innovative company."
];

const categories = ["care", "restaurant", "shop", "delivery"];
const workTypes = ["daily", "temporary"];
const shifts = ["morning", "evening", "full"];

// Amman coordinates (approximate)
const ammanCoordinates = [
  [35.9106, 31.9539], // Downtown
  [35.9200, 31.9500], // West Amman
  [35.9000, 31.9600], // East Amman
  [35.9300, 31.9400], // North Amman
  [35.8900, 31.9700], // South Amman
  [35.9150, 31.9450], // Central Amman
  [35.9050, 31.9650], // University area
  [35.9250, 31.9350], // Business district
  [35.8950, 31.9750], // Residential area
  [35.9350, 31.9300]  // Industrial area
];

// Generate random date within next 30 days
const generateRandomDate = () => {
  const today = new Date();
  const futureDate = new Date(today.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000);
  return futureDate;
};

// Generate random salary
const generateRandomSalary = () => {
  return Math.floor(Math.random() * 500) + 200; // 200-700 JD
};

// Generate random location
const generateRandomLocation = () => {
  const randomCoord = ammanCoordinates[Math.floor(Math.random() * ammanCoordinates.length)];
  return {
    type: "Point",
    coordinates: [
      randomCoord[0] + (Math.random() - 0.5) * 0.01, // Add some randomness
      randomCoord[1] + (Math.random() - 0.5) * 0.01
    ]
  };
};

// Generate random job categories for users
const generateRandomJobCategories = () => {
  const numCategories = Math.floor(Math.random() * 3) + 1; // 1-3 categories
  const shuffled = categories.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, numCategories);
};

// Create sample users
const createSampleUsers = async () => {
  console.log("Creating sample users...");
  const users = [];
  // Create seekers (50 users)
  for (let i = 0; i < 50; i++) {
    const hashedPassword = await bcrypt.hash("password123", 12);
    const user = new User({
      name: sampleNames[i],
      email: sampleEmails[i],
      password: "password123",
      role: "seeker",
      phone: samplePhones[i],
      jobProfile: {
        jobCategories: generateRandomJobCategories(),
        notes: `Experienced worker in ${generateRandomJobCategories().join(", ")}`
      },
      location: generateRandomLocation(),
      points: Math.floor(Math.random() * 100) + 1, // 1-100 points
      approved: true
    });
    users.push(await user.save());
    console.log(`Created seeker: ${user.name}`);
  }
  // Create employers (20 users)
  for (let i = 50; i < 70; i++) {
    const hashedPassword = await bcrypt.hash("password123", 12);
    const user = new User({
      name: sampleNames[i],
      email: sampleEmails[i],
      password: "password123",
      role: "employer",
      phone: samplePhones[i],
      approved: true
    });
    users.push(await user.save());
    console.log(`Created employer: ${user.name}`);
  }
  return users;
};

// Create sample jobs
const createSampleJobs = async (employers) => {
  console.log("Creating sample jobs...");
  const jobs = [];
  for (let i = 0; i < 100; i++) {
    const randomEmployer = employers[Math.floor(Math.random() * employers.length)];
    const randomTitle = jobTitles[Math.floor(Math.random() * jobTitles.length)];
    const randomDescription = jobDescriptions[Math.floor(Math.random() * jobDescriptions.length)];
    const job = new Job({
      title: randomTitle,
      description: randomDescription,
      category: categories[Math.floor(Math.random() * categories.length)],
      workType: workTypes[Math.floor(Math.random() * workTypes.length)],
      shift: shifts[Math.floor(Math.random() * shifts.length)],
      date: generateRandomDate(),
      salary: generateRandomSalary(),
      location: generateRandomLocation(),
      employerId: randomEmployer._id,
      applicants: [],
      duration: ["Full Time", "Part Time", "Contract", "Internship"][Math.floor(Math.random()*4)]
    });
    jobs.push(await job.save());
    console.log(`Created job: ${job.title}`);
  }
  return jobs;
};

// Add some applications to jobs
const addSampleApplications = async (jobs, seekers) => {
  console.log("Adding sample applications...");
  
  for (let i = 0; i < jobs.length; i++) {
    const job = jobs[i];
    const numApplicants = Math.floor(Math.random() * 5) + 1; // 1-5 applicants
    
    for (let j = 0; j < numApplicants; j++) {
      const randomSeeker = seekers[Math.floor(Math.random() * seekers.length)];
      const statuses = ["pending", "accepted", "rejected", "completed"];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      
      job.applicants.push({
        userId: randomSeeker._id,
        status: randomStatus,
        rating: randomStatus === "completed" ? Math.floor(Math.random() * 5) + 1 : null
      });
    }
    
    await job.save();
    console.log(`Added ${job.applicants.length} applicants to job: ${job.title}`);
  }
};

const createDemoJobsForEmployer = async () => {
  const jobs = [
    {
      title: "Sales Representative",
      description: "Looking for a motivated sales representative to join our growing team.",
      category: "shop",
      workType: "daily",
      shift: "morning",
      date: new Date(),
      salary: 350,
      location: generateRandomLocation(),
      employerId: "68809759c40e92f10480c596",
      applicants: [],
      duration: "Full Time"
    },
    {
      title: "Customer Service Agent",
      description: "Provide excellent customer service and handle client inquiries.",
      category: "shop",
      workType: "temporary",
      shift: "evening",
      date: new Date(),
      salary: 300,
      location: generateRandomLocation(),
      employerId: "68809759c40e92f10480c596",
      applicants: [],
      duration: "Part Time"
    },
    {
      title: "Warehouse Worker",
      description: "Assist with inventory and shipping in our main warehouse.",
      category: "delivery",
      workType: "daily",
      shift: "full",
      date: new Date(),
      salary: 400,
      location: generateRandomLocation(),
      employerId: "68809759c40e92f10480c596",
      applicants: [],
      duration: "Full Time"
    }
  ];

  for (const job of jobs) {
    await Job.create(job);
    console.log(`Created demo job for employer: ${job.title}`);
  }
};

// Main seeding function
const seedDatabase = async () => {
  try {
    console.log("Starting database seeding...");
    
    // Clear existing data
    await User.deleteMany({});
    await Job.deleteMany({});
    console.log("Cleared existing data");
    
    // Create users
    const users = await createSampleUsers();
    const seekers = users.filter(user => user.role === "seeker");
    const employers = users.filter(user => user.role === "employer");
    
    // Create jobs
    const jobs = await createSampleJobs(employers);
    
    // Add applications
    await addSampleApplications(jobs, seekers);
    
    console.log("\n✅ Database seeding completed successfully!");
    console.log(`📊 Created ${users.length} users (${seekers.length} seekers, ${employers.length} employers)`);
    console.log(`💼 Created ${jobs.length} jobs`);
    console.log(`📝 Added sample applications to jobs`);
    
    // Display some sample data
    console.log("\n📋 Sample Data Summary:");
    console.log("Users with points:");
    seekers.forEach(seeker => {
      console.log(`- ${seeker.name}: ${seeker.points} points`);
    });
    
    console.log("\nJobs by category:");
    const jobStats = {};
    jobs.forEach(job => {
      jobStats[job.category] = (jobStats[job.category] || 0) + 1;
    });
    Object.entries(jobStats).forEach(([category, count]) => {
      console.log(`- ${category}: ${count} jobs`);
    });
    
  } catch (error) {
    console.error("❌ Error seeding database:", error);
  } finally {
    mongoose.connection.close();
    console.log("Database connection closed");
  }
};

// Connect to database and run seeding
mongoose
  .connect(process.env.data)
  .then(() => {
    console.log("Connected to MongoDB Atlas");
    seedDatabase();
    createDemoJobsForEmployer();
  })
  .catch((error) => {
    console.error("Error connecting to database:", error);
  }); 