import React, { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CreateJobOpportunity from "../components/CreateJobOpportunity";
import CreateSurvey from "../components/CreateSurvey";
import JobPostCard from "../components/JobPostCard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart,
} from "recharts";
import logo from "../assets/LOGO.png";
import { Link } from "react-router-dom";
import axios from "axios";

const suggestedJobSeekers = [
  {
    name: "Muhammad Zahid",
    role: "Full Time",
    type: "Junior Management",
    salary: "22,174 - 40,234 VND",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    invited: true,
  },
  {
    name: "Sama Khawar",
    role: "Full Time",
    type: "Junior Management",
    salary: "22,174 - 40,234 VND",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    invited: false,
  },
  {
    name: "Asif Ahmed",
    role: "Full Time",
    type: "Junior Management",
    salary: "22,174 - 40,234 VND",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    invited: false,
  },
  // Extra demo cards
  {
    name: "Layla Noor",
    role: "Part Time",
    type: "UI/UX Designer",
    salary: "18,000 - 30,000 VND",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    invited: false,
  },
  {
    name: "Omar Khaled",
    role: "Remote",
    type: "Backend Developer",
    salary: "25,000 - 45,000 VND",
    avatar: "https://randomuser.me/api/portraits/men/77.jpg",
    invited: false,
  },
  {
    name: "Sara Youssef",
    role: "Full Time",
    type: "QA Tester",
    salary: "20,000 - 35,000 VND",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    invited: false,
  },
  {
    name: "Bilal Ahmed",
    role: "Internship",
    type: "Frontend Developer",
    salary: "10,000 - 15,000 VND",
    avatar: "https://randomuser.me/api/portraits/men/80.jpg",
    invited: false,
  },
];

const jobPosts = [
  {
    id: 1,
    title: "Web Developer",
    applicants: [
      {
        name: "Muhammad Zahid",
        email: "zahid@email.com",
        phone: "+123456789",
        status: "pending",
      },
      {
        name: "Sama Khawar",
        email: "sama@email.com",
        phone: "+987654321",
        status: "accepted",
      },
    ],
  },
  {
    id: 2,
    title: "iOS Developer",
    applicants: [
      {
        name: "Asif Ahmed",
        email: "asif@email.com",
        phone: "+1122334455",
        status: "rejected",
      },
    ],
  },
  {
    id: 3,
    title: "3D Animator",
    applicants: [
      {
        name: "Zohal Ali",
        email: "zohal@email.com",
        phone: "+9988776655",
        status: "pending",
      },
    ],
  },
  // Extra demo cards
  {
    id: 4,
    title: "UI Designer",
    applicants: [
      {
        name: "Layla Noor",
        email: "layla@email.com",
        phone: "+111222333",
        status: "pending",
      },
    ],
  },
  {
    id: 5,
    title: "Backend Engineer",
    applicants: [
      {
        name: "Omar Khaled",
        email: "omar@email.com",
        phone: "+444555666",
        status: "pending",
      },
    ],
  },
  {
    id: 6,
    title: "QA Tester",
    applicants: [
      {
        name: "Sara Youssef",
        email: "sara@email.com",
        phone: "+777888999",
        status: "pending",
      },
    ],
  },
];

const recentJobPosts = [
  {
    title: "Web Developer",
    salary: "22,174 - 40,234 VND",
    type: "Experienced",
    duration: "Seasonal",
    applications: 15,
  },
  {
    title: "iOS Developer",
    salary: "22,174 - 40,234 VND",
    type: "Experienced",
    duration: "Seasonal",
    applications: 12,
  },
  {
    title: "3D Animator",
    salary: "22,174 - 40,234 VND",
    type: "Experienced",
    duration: "Seasonal",
    applications: 8,
  },
  // Extra demo cards
  {
    title: "UI Designer",
    salary: "18,000 - 30,000 VND",
    type: "Entry Level",
    duration: "Full Time",
    applications: 20,
  },
  {
    title: "Backend Engineer",
    salary: "25,000 - 45,000 VND",
    type: "Experienced",
    duration: "Remote",
    applications: 10,
  },
  {
    title: "QA Tester",
    salary: "20,000 - 35,000 VND",
    type: "Mid Level",
    duration: "Contract",
    applications: 7,
  },
  {
    title: "Frontend Developer",
    salary: "15,000 - 25,000 VND",
    type: "Internship",
    duration: "Part Time",
    applications: 5,
    applicants: ["Asif Ahmed"],
  },
  {
    title: "DevOps Engineer",
    salary: "30,000 - 50,000 VND",
    type: "Senior",
    duration: "Full Time",
    applications: 13,
    applicants: ["Ali Hassan", "Mona Fares", "Rami Said"],
  },
  {
    title: "Product Manager",
    salary: "40,000 - 60,000 VND",
    type: "Senior",
    duration: "Full Time",
    applications: 9,
    applicants: ["Sara Youssef", "Omar Khaled"],
  },
  {
    title: "Mobile App Developer",
    salary: "22,000 - 38,000 VND",
    type: "Mid Level",
    duration: "Remote",
    applications: 6,
    applicants: ["Layla Noor", "Bilal Ahmed"],
  },
  {
    title: "Data Analyst",
    salary: "20,000 - 32,000 VND",
    type: "Entry Level",
    duration: "Contract",
    applications: 4,
    applicants: ["Asif Ahmed"],
  },
  {
    title: "Marketing Specialist",
    salary: "18,000 - 28,000 VND",
    type: "Experienced",
    duration: "Part Time",
    applications: 8,
    applicants: ["Muhammad Zahid", "Sama Khawar", "Zohal Ali"],
  },
];

const newApplicants = [
  {
    name: "Muhammad Zahid",
    role: "Web Developer",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    contact: {
      email: "zahid@example.com",
      phone: "+1-202-555-0191",
    },
    experience: [
      {
        title: "Junior Web Developer",
        company: "Tech Solutions Inc.",
        duration: "2021 - 2022",
        description:
          "Assisted in developing and maintaining web applications using React and Node.js.",
      },
      {
        title: "Web Dev Intern",
        company: "Creative Agency",
        duration: "2020 - 2021",
        description:
          "Contributed to small projects and learned about agile methodologies.",
      },
    ],
  },
  {
    name: "Sama Khawar",
    role: "Web Developer",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    contact: {
      email: "sama@example.com",
      phone: "+1-202-555-0144",
    },
    experience: [
      {
        title: "Frontend Developer",
        company: "BrightApps",
        duration: "2020 - Present",
        description:
          "Specialized in creating responsive and interactive UIs with Vue.js.",
      },
    ],
  },
  {
    name: "Asif Ahmed",
    role: "Designer",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    contact: {
      email: "asif@example.com",
      phone: "+1-202-555-0145",
    },
    experience: [
      {
        title: "UI/UX Designer",
        company: "Design Hub",
        duration: "2019 - Present",
        description:
          "Led the design of several mobile apps from concept to launch.",
      },
      {
        title: "Graphic Designer",
        company: "Ad Masters",
        duration: "2017 - 2019",
        description: "Created marketing materials and brand assets.",
      },
    ],
  },
  {
    name: "Zohal Ali",
    role: "Designer",
    avatar: "https://randomuser.me/api/portraits/men/46.jpg",
    contact: {
      email: "zohal@example.com",
      phone: "+1-202-555-0146",
    },
    experience: [
      {
        title: "Lead Designer",
        company: "Innovate LLC",
        duration: "2021 - Present",
        description:
          "Managed a team of designers and oversaw all creative output.",
      },
    ],
  },
  {
    name: "Hassan Ali",
    role: "Web Developer",
    avatar: "https://randomuser.me/api/portraits/men/50.jpg",
    contact: { email: "hassan@example.com", phone: "+1-202-555-0150" },
    experience: [
      {
        title: "Full Stack Developer",
        company: "E-commerce Inc.",
        duration: "2019 - Present",
        description:
          "Built and maintained features for a large-scale e-commerce platform.",
      },
    ],
  },
  {
    name: "Nadia Fouad",
    role: "Designer",
    avatar: "https://randomuser.me/api/portraits/women/51.jpg",
    contact: { email: "nadia@example.com", phone: "+1-202-555-0151" },
    experience: [
      {
        title: "Product Designer",
        company: "SaaS Solutions",
        duration: "2020 - Present",
        description:
          "Focused on user research and improving product usability.",
      },
    ],
  },
  {
    name: "Karim Atef",
    role: "Data Analyst",
    avatar: "https://randomuser.me/api/portraits/men/52.jpg",
    contact: { email: "karim@example.com", phone: "+1-202-555-0152" },
    experience: [
      {
        title: "Data Analyst Intern",
        company: "Finance Corp",
        duration: "2022 - Present",
        description: "Analyzed datasets to generate business insights.",
      },
    ],
  },
  {
    name: "Aisha Omar",
    role: "Web Developer",
    avatar: "https://randomuser.me/api/portraits/women/53.jpg",
    contact: { email: "aisha@example.com", phone: "+1-202-555-0153" },
    experience: [
      {
        title: "Junior Frontend Developer",
        company: "Web Wizards",
        duration: "2022 - Present",
        description: "Worked on UI components and state management.",
      },
    ],
  },
];

const applicantsByRole = newApplicants.reduce((acc, applicant) => {
  (acc[applicant.role] = acc[applicant.role] || []).push(applicant);
  return acc;
}, {});

const SIDEBAR_SECTIONS = [
  { key: "statistics", label: "Statistics" },
  { key: "recent", label: "All Published Job Posts" },
  { key: "create_job", label: "Create Job Opportunity" },
  { key: "surveys", label: "Surveys" },
];

const EmployerDashboard = ({ addJob }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobs, setJobs] = useState(jobPosts);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  const [activeSection, setActiveSection] = useState("statistics");
  const [acceptedSeekers, setAcceptedSeekers] = useState({});
  const [recentModal, setRecentModal] = useState({ open: false, job: null });
  const [applicantModal, setApplicantModal] = useState({
    open: false,
    applicant: null,
  });
  const [visibleApplicants, setVisibleApplicants] = useState({});
  const [posts, setPosts] = useState(recentJobPosts);
  const [editModal, setEditModal] = useState({
    open: false,
    job: null,
    index: null,
  });
  const [deleteConfirm, setDeleteConfirm] = useState({
    open: false,
    index: null,
  });
  const [jobForm, setJobForm] = useState({
    title: "",
    description: "",
    requirements: "",
    responsibilities: "",
    type: "Full-time",
    shift: "Day Shift",
    category: "care",
    location: "",
    date: new Date().toISOString().slice(0, 10),
    period: "",
    hours: "",
    salary: "",
  });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // Survey state
  const [survey, setSurvey] = useState([
    {
      question: "",
      answerType: "multiple", // 'multiple', 'radio', 'text', 'range'
      options: [""], // for multiple/radio
      range: { min: "", max: "" }, // for range
    },
  ]);

  const [publishedSurveys, setPublishedSurveys] = useState([]);
  const handleSurveyCreated = useCallback((survey) => {
    setPublishedSurveys((prev) => [survey, ...prev]);
  }, []);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditModal((prev) => ({
      ...prev,
      job: { ...prev.job, [name]: value },
    }));
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    setPosts((prevPosts) =>
      prevPosts.map((post, index) =>
        index === editModal.index ? editModal.job : post
      )
    );
    setEditModal({ open: false, job: null, index: null });
  };

  const handleDelete = (index) => {
    setPosts((prevPosts) => prevPosts.filter((_, i) => i !== index));
    setDeleteConfirm({ open: false, index: null });
  };

  // Handle Accept/Reject for job post
  const handleJobStatus = (jobId, status) => {
    setToast({
      show: true,
      message: `Job ${jobId} marked as ${
        status === "accepted" ? "Accepted" : "Rejected"
      }`,
      type: status,
    });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 2000);
  };

  // Handle Accept/Reject for applicant
  const handleApplicantStatus = (jobId, applicantIdx, status) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === jobId
          ? {
              ...job,
              applicants: job.applicants.map((app, idx) =>
                idx === applicantIdx ? { ...app, status } : app
              ),
            }
          : job
      )
    );
  };

  // Open modal to view applicants
  const openApplicantsModal = (job) => {
    setSelectedJob(job);
    setModalOpen(true);
  };

  // Close modal
  const closeApplicantsModal = () => {
    setModalOpen(false);
    setSelectedJob(null);
  };

  // Handle Accept for suggested job seeker
  const handleAcceptSeeker = (idx) => {
    setAcceptedSeekers((prev) => ({ ...prev, [idx]: true }));
  };

  const handleViewMore = (role) => {
    setVisibleApplicants((prev) => ({
      ...prev,
      [role]: (prev[role] || 2) + 2,
    }));
  };

  const handleJobFormChange = (e) => {
    const { name, value } = e.target;
    setJobForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePublishJob = (e) => {
    e.preventDefault();
    const newJob = {
      ...jobForm,
      company: "Renesis Tech PVT.Ltd", // Example company
      rating: 4.5, // Example rating
      applicants: 0,
      icon: "💼",
    };
    addJob(newJob);
    // Optionally, navigate to home page after publishing
    navigate("/");
  };

  const handleSurveyQuestionChange = (idx, field, value) => {
    setSurvey((prev) =>
      prev.map((q, i) => (i === idx ? { ...q, [field]: value } : q))
    );
  };

  const handleSurveyOptionChange = (qIdx, optIdx, value) => {
    setSurvey((prev) =>
      prev.map((q, i) =>
        i === qIdx
          ? {
              ...q,
              options: q.options.map((opt, j) => (j === optIdx ? value : opt)),
            }
          : q
      )
    );
  };

  const addSurveyOption = (qIdx) => {
    setSurvey((prev) =>
      prev.map((q, i) =>
        i === qIdx ? { ...q, options: [...q.options, ""] } : q
      )
    );
  };

  const handleSurveyRangeChange = (qIdx, field, value) => {
    setSurvey((prev) =>
      prev.map((q, i) =>
        i === qIdx ? { ...q, range: { ...q.range, [field]: value } } : q
      )
    );
  };

  const addSurveyQuestion = () => {
    setSurvey((prev) => [
      ...prev,
      {
        question: "",
        answerType: "multiple",
        options: [""],
        range: { min: "", max: "" },
      },
    ]);
  };

  const handleSurveyTypeChange = (idx, value) => {
    setSurvey((prev) =>
      prev.map((q, i) =>
        i === idx
          ? {
              ...q,
              answerType: value,
              options: value === "multiple" || value === "radio" ? [""] : [],
              range: value === "range" ? { min: "", max: "" } : {},
            }
          : q
      )
    );
  };

  const handleSurveySubmit = (e) => {
    e.preventDefault();
    // Here you can send the survey to the backend or handle it as needed
    alert("Survey submitted!");
  };

  const [viewModal, setViewModal] = useState({
    open: false,
    job: null,
    index: null,
  });
  const [editMode, setEditMode] = useState(false);
  const [editJob, setEditJob] = useState(null);
  const [showApplicants, setShowApplicants] = useState(false);
  const [applicantActions, setApplicantActions] = useState({}); // { [applicantIndex]: { status, completed, rating } }
  const [surveyTab, setSurveyTab] = useState("create"); // 'create' or 'all'
  // أضيف state لجلب استبيانات صاحب العمل
  const [employerSurveys, setEmployerSurveys] = useState([]);
  const [loadingSurveys, setLoadingSurveys] = useState(false);
  const [surveyError, setSurveyError] = useState(null);

  useEffect(() => {
    if (activeSection === "surveys" && surveyTab === "all") {
      const fetchSurveys = async () => {
        setLoadingSurveys(true);
        setSurveyError(null);
        try {
          const token = localStorage.getItem("token");
          const res = await axios.get(
            "http://localhost:3333/api/surveys/employer",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          setEmployerSurveys(res.data.surveys || res.data); // عدل حسب استجابة API
          console.log("Surveys from API:", res.data.surveys || res.data);
        } catch (err) {
          setSurveyError("Failed to load surveys");
        } finally {
          setLoadingSurveys(false);
        }
      };
      fetchSurveys();
    }
  }, [activeSection, surveyTab]);

  // Helper to update applicant status in posts
  const updateApplicantStatus = async (jobId, userId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      // const token =
      //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4N2UyNWM4MzI4ZmRiNzM3NjczMWI2ZiIsImlhdCI6MTc1MzI1NDA0NiwiZXhwIjoxNzUzMzQwNDQ2fQ.o3GORW8MD1ATqAGuv9PGpckvBpHgbhz3Cst7FyLDUTY";
      await axios.put(
        `http://localhost:3333/api/jobs/${jobId}/applicants/${userId}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const rateApplicant = async (jobId, applicantId, rating) => {
    try {
      const token = localStorage.getItem("token");
      // const token =
      //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4N2UyNWM4MzI4ZmRiNzM3NjczMWI2ZiIsImlhdCI6MTc1MzI1NDA0NiwiZXhwIjoxNzUzMzQwNDQ2fQ.o3GORW8MD1ATqAGuv9PGpckvBpHgbhz3Cst7FyLDUTY";
      await axios.put(
        `http://localhost:3333/api/jobs/job/rate/${jobId}/${applicantId}`,
        { rating },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      console.error("Failed to submit rating:", error);
    }
  };

  // Example survey for demo card
  const demoSurvey = {
    _id: "687f7d8f1559788a72171f5a",
    title: "ةىيتيتيس",
    description: "يىينتىيتي",
    employer: {
      _id: "687e25c8328fdb7376731b6f",
      name: "emploer",
      email: "emploer@gmail.com",
    },
    questions: [
      {
        question: "ننمؤةمنؤنءؤ",
        type: "checkbox",
        options: ["نتمستؤنسمسء", "زوةؤسنةنمء"],
        required: false,
        order: 0,
        _id: "687f7d8f1559788a72171f5b",
      },
      {
        question: "نىءمتتءىؤتمء",
        type: "radio",
        options: ["الاتاءلاؤاتؤء", "ةىؤمتؤمتءؤ"],
        required: false,
        order: 1,
        _id: "687f7d8f1559788a72171f5c",
      },
      {
        question: "نىؤنتاؤنتاؤتء",
        type: "text",
        options: [],
        required: false,
        order: 2,
        _id: "687f7d8f1559788a72171f5d",
      },
      {
        question: "jxjnkjxsjakbxsa",
        type: "number",
        options: [],
        required: false,
        order: 3,
        _id: "687f7d8f1559788a72171f5e",
      },
    ],
    isActive: true,
    expiresAt: "2025-07-25T00:00:00.000Z",
    targetSeekers: ["ننىمىنم"],
    createdAt: "2025-07-22T12:01:19.611Z",
    updatedAt: "2025-07-22T12:01:19.611Z",
    __v: 0,
  };

  // Demo statistics for popup
  const demoSurveyStats = {
    survey: {
      _id: "687f7d8f1559788a72171f5a",
      title: "ةىيتيتيس",
      description: "يىينتىيتي",
      createdAt: "2025-07-22T12:01:19.611Z",
    },
    statistics: {
      totalResponses: 2,
      questions: [
        {
          question: "ننمؤةمنؤنءؤ",
          type: "checkbox",
          totalAnswers: 2,
          options: {
            نتمستؤنسمسء: 2,
          },
        },
        {
          question: "نىءمتتءىؤتمء",
          type: "radio",
          totalAnswers: 2,
          options: {
            ةىؤمتؤمتءؤ: 2,
          },
        },
        {
          question: "نىؤنتاؤنتاؤتء",
          type: "text",
          totalAnswers: 2,
          textAnswers: ["هذه إجابة نصية", "هذه إجابة نصية"],
        },
        {
          question: "jxjnkjxsjakbxsa",
          type: "number",
          totalAnswers: 2,
          average: 42,
          min: 42,
          max: 42,
          allNumbers: [42, 42],
        },
      ],
    },
  };

  const [surveyStatsModal, setSurveyStatsModal] = useState({
    open: false,
    stats: null,
    loading: false,
    error: null,
  });

  // Chart data
  const barData = [
    { name: "Jan", Jobs: 8 },
    { name: "Feb", Jobs: 12 },
    { name: "Mar", Jobs: 15 },
    { name: "Apr", Jobs: 10 },
    { name: "May", Jobs: 18 },
    { name: "Jun", Jobs: 14 },
  ];
  // Applicants per job (from posts)
  const applicantsPerJob = posts.map((j) => ({
    name: j.title,
    Applicants: Array.isArray(j.applicants) ? j.applicants.length : 0,
  }));
  // Pie chart for job types
  const typeCounts = posts.reduce((acc, j) => {
    const type = j.type || "Other";
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});
  const pieTypeData = Object.entries(typeCounts).map(([name, value]) => ({
    name,
    value,
  }));
  const pieColors = [
    "#ffd700",
    "#2563eb",
    "#14213d",
    "#fbbf24",
    "#a3e635",
    "#f472b6",
  ];
  // Area chart for salary distribution
  const salaryData = posts.map((j) => ({
    name: j.title,
    Salary: parseInt((j.salary || "").toString().replace(/[^\d]/g, "")) || 0,
  }));
  // Radar chart for job type vs. applications
  const radarData = Object.entries(typeCounts).map(([type, count]) => {
    const totalApps = posts
      .filter((j) => (j.type || "Other") === type)
      .reduce(
        (sum, j) =>
          sum + (Array.isArray(j.applicants) ? j.applicants.length : 0),
        0
      );
    return { type, Jobs: count, Applications: totalApps };
  });
  // Composed chart for jobs and applicants
  const composedData = posts.map((j) => ({
    name: j.title,
    Jobs: 1,
    Applicants: Array.isArray(j.applicants) ? j.applicants.length : 0,
  }));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    const fetchEmployerJobs = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:3333/api/jobs/employer", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.data.success) {
          setPosts(res.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch employer jobs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployerJobs();
  }, []);

  // State for survey statistics modal
  // const [surveyStatsModal, setSurveyStatsModal] = useState({ open: false, stats: null, loading: false, error: null });

  // Handler to open modal and fetch statistics
  const handleOpenSurveyStats = async (surveyId) => {
    setSurveyStatsModal({
      open: true,
      stats: null,
      loading: true,
      error: null,
    });
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `http://localhost:3333/api/surveys/statistics/${surveyId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setSurveyStatsModal({
        open: true,
        stats: res.data,
        loading: false,
        error: null,
      });
    } catch (err) {
      setSurveyStatsModal({
        open: true,
        stats: null,
        loading: false,
        error: "Failed to load statistics",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Toast Popup */}
      {toast.show && (
        <div
          className={`fixed top-1/2 left-1/2 z-50 px-8 py-5 rounded-xl shadow-2xl text-white font-semibold flex items-center gap-3 text-lg transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 ${
            toast.type === "accepted" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          <span className="text-2xl">
            {toast.type === "accepted" ? "✅" : "❌"}
          </span>
          {toast.message}
        </div>
      )}
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#14213d] flex flex-col items-center py-8 space-y-6 fixed top-0 left-0 h-screen z-40 overflow-y-auto shadow-lg">
        <div className="mb-8 mt-2">
          <img
            src={logo}
            alt="UpToYou Logo"
            className="h-15 w-auto object-contain"
            style={{ maxHeight: "120px", minHeight: "80px" }}
          />
        </div>
        <nav className="flex flex-col gap-2 w-full px-4">
          {SIDEBAR_SECTIONS.map((section) => (
            <button
              key={section.key}
              onClick={() => setActiveSection(section.key)}
              className={`text-left px-4 py-3 rounded-lg font-semibold text-base transition-all duration-200 mb-1 w-full ${
                activeSection === section.key
                  ? "bg-[#1a2238] text-[#ffd700] shadow border-2 border-[#ffd700]"
                  : "text-[#e5e5e5] hover:bg-[#1a2238] border-2 border-transparent"
              }`}
            >
              {section.label}
            </button>
          ))}
        </nav>
        <div className="flex-1"></div>
        {/* Logout/door icon at bottom */}
        <button
          onClick={handleLogout}
          className="w-10 h-10 bg-[#1a2238] rounded-full flex items-center justify-center text-[#ffd700] border-2 border-[#ffd700] hover:bg-[#ffd700]/10 transition mb-2"
          title="Log out"
        >
          {/* Door/logout SVG icon */}
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="#ffd700"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <rect x="6" y="3" width="9" height="18" rx="2" />
            <path d="M15 12h5m-2-2v4" strokeLinecap="round" />
          </svg>
        </button>
      </aside>
      {/* Main Content */}
      <main
        className="flex-1 px-8 py-6 bg-[#f8fafc]"
        style={{ marginLeft: "16rem" }}
      >
        {/* Statistics Section */}
        {activeSection === "statistics" && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-[#ffd700]">
              <span className="text-3xl">
                {/* Analytics/graph icon */}
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="#ffd700"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M4 17v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14 17v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6"
                    strokeLinecap="round"
                  />
                  <path d="M4 21h16" strokeLinecap="round" />
                </svg>
              </span>
              Statistics
            </h2>
            <div className="w-full bg-white rounded-xl shadow p-4 border-2 border-[#ffd700] mb-8">
              <div className="font-bold text-[#14213d] mb-2">
                Jobs Posted Per Month
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={barData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" stroke="#14213d" />
                  <YAxis stroke="#14213d" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Jobs" fill="#ffd700" name="Jobs Posted" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Applicants per job line chart */}
              <div className="bg-white rounded-xl shadow p-4 border-2 border-[#ffd700] flex flex-col items-center">
                <div className="font-bold text-[#14213d] mb-2">
                  Applicants Per Job
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart
                    data={applicantsPerJob}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" stroke="#14213d" />
                    <YAxis stroke="#14213d" />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="Applicants"
                      stroke="#2563eb"
                      strokeWidth={3}
                      dot={{ r: 5, fill: "#ffd700" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              {/* Pie chart for job types */}
              <div className="bg-white rounded-xl shadow p-4 border-2 border-[#ffd700] flex flex-col items-center">
                <div className="font-bold text-[#14213d] mb-2">
                  Job Types Distribution
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={pieTypeData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={70}
                      label
                    >
                      {pieTypeData.map((entry, idx) => (
                        <Cell
                          key={`cell-${idx}`}
                          fill={pieColors[idx % pieColors.length]}
                        />
                      ))}
                    </Pie>
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              {/* Area chart for salary distribution */}
              <div className="bg-white rounded-xl shadow p-4 border-2 border-[#ffd700] flex flex-col items-center md:col-span-2">
                <div className="font-bold text-[#14213d] mb-2">
                  Salary Distribution by Job
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart
                    data={salaryData}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="colorSalary"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#ffd700"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="#2563eb"
                          stopOpacity={0.2}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" stroke="#14213d" />
                    <YAxis stroke="#14213d" />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="Salary"
                      stroke="#ffd700"
                      fill="url(#colorSalary)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              {/* Radar chart for job type vs. applications */}
              <div className="bg-white rounded-xl shadow p-4 border-2 border-[#ffd700] flex flex-col items-center">
                <div className="font-bold text-[#14213d] mb-2">
                  Job Type vs. Applications
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart
                    cx="50%"
                    cy="50%"
                    outerRadius="80%"
                    data={radarData}
                  >
                    <PolarGrid />
                    <PolarAngleAxis dataKey="type" stroke="#14213d" />
                    <PolarRadiusAxis stroke="#14213d" />
                    <Radar
                      name="Jobs"
                      dataKey="Jobs"
                      stroke="#ffd700"
                      fill="#ffd700"
                      fillOpacity={0.4}
                    />
                    <Radar
                      name="Applications"
                      dataKey="Applications"
                      stroke="#2563eb"
                      fill="#2563eb"
                      fillOpacity={0.3}
                    />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              {/* Composed chart for jobs and applicants */}
              <div className="bg-white rounded-xl shadow p-4 border-2 border-[#ffd700] flex flex-col items-center">
                <div className="font-bold text-[#14213d] mb-2">
                  Jobs & Applicants Overview
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <ComposedChart
                    data={composedData}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" stroke="#14213d" />
                    <YAxis stroke="#14213d" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="Jobs" barSize={20} fill="#ffd700" />
                    <Line
                      type="monotone"
                      dataKey="Applicants"
                      stroke="#2563eb"
                      strokeWidth={3}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
        {/* All Published Job Posts (was Recent Job Posts) */}
        {activeSection === "recent" && (
          <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-700 mb-4">
              All Published Job Posts
            </h2>
            {loading ? (
              <div>Loading...</div>
            ) : (
              <div className="grid grid-cols-3 gap-6">
                {posts.map((job, idx) => (
                  <JobPostCard
                    key={idx}
                    job={job}
                    onView={() => {
                      setEditMode(false);
                      setViewModal({ open: true, job: job, index: idx });
                      setEditJob(null);
                      setShowApplicants(false);
                    }}
                    applicantStatuses={
                      Array.isArray(job.applicants)
                        ? job.applicants.map((app) => ({
                            status: app.status,
                            rating: app.rating,
                          }))
                        : []
                    }
                  />
                ))}
              </div>
            )}
            {/* View/Edit Modal */}
            {viewModal.open && viewModal.job && (
              <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-2xl relative">
                  <button
                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-2xl"
                    onClick={() => {
                      setViewModal({ open: false, job: null });
                      setEditMode(false);
                      setShowApplicants(false);
                    }}
                  >
                    &times;
                  </button>
                  {!editMode && !showApplicants && (
                    <>
                      <h3 className="text-lg font-bold text-gray-700 mb-4">
                        Job Details
                      </h3>
                      <div className="space-y-2">
                        <div>
                          <span className="font-semibold">Title:</span>{" "}
                          {viewModal.job.title}
                        </div>
                        <div>
                          <span className="font-semibold">Description:</span>{" "}
                          {viewModal.job.description}
                        </div>
                        <div>
                          <span className="font-semibold">Category:</span>{" "}
                          {viewModal.job.category}
                        </div>
                        <div>
                          <span className="font-semibold">Work Type:</span>{" "}
                          {viewModal.job.workType || viewModal.job.type}
                        </div>
                        <div>
                          <span className="font-semibold">Shift:</span>{" "}
                          {viewModal.job.shift}
                        </div>
                        <div>
                          <span className="font-semibold">Date:</span>{" "}
                          {viewModal.job.date}
                        </div>
                        <div>
                          <span className="font-semibold">Salary:</span>{" "}
                          {viewModal.job.salary}
                        </div>
                        <div>
                          <span className="font-semibold">Duration:</span>{" "}
                          {viewModal.job.duration}
                        </div>
                        {viewModal.job.requirement && (
                          <div>
                            <span className="font-semibold">Requirements:</span>{" "}
                            <ul className="list-disc pl-6">
                              {viewModal.job.requirement.map((r, i) => (
                                <li key={i}>{r}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {viewModal.job.responsibility && (
                          <div>
                            <span className="font-semibold">
                              Responsibilities:
                            </span>{" "}
                            <ul className="list-disc pl-6">
                              {viewModal.job.responsibility.map((r, i) => (
                                <li key={i}>{r}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {viewModal.job.location &&
                          viewModal.job.location.coordinates && (
                            <div>
                              <span className="font-semibold">Location:</span>{" "}
                              Lat: {viewModal.job.location.coordinates[1]}, Lng:{" "}
                              {viewModal.job.location.coordinates[0]}
                            </div>
                          )}
                        {viewModal.job.employerId && (
                          <div>
                            <span className="font-semibold">Employer:</span>{" "}
                            {viewModal.job.employerId.name} (
                            {viewModal.job.employerId.email},{" "}
                            {viewModal.job.employerId.phone})
                          </div>
                        )}
                      </div>
                      <div className="flex gap-3 mt-6">
                        <button
                          className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-md hover:bg-yellow-200"
                          onClick={() => {
                            setEditMode(true);
                            setEditJob({ ...viewModal.job });
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200"
                          onClick={() => setShowApplicants(true)}
                        >
                          Show Applicants
                        </button>
                      </div>
                    </>
                  )}
                  {editMode && (
                    <>
                      <h3 className="text-lg font-bold text-gray-700 mb-4">
                        Edit Job
                      </h3>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          setPosts((prev) =>
                            prev.map((p, i) =>
                              i === viewModal.index ? editJob : p
                            )
                          );
                          setViewModal({ open: false, job: null });
                          setEditMode(false);
                          setEditJob(null);
                        }}
                      >
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700">
                              Title
                            </label>
                            <input
                              type="text"
                              name="title"
                              value={editJob.title}
                              onChange={(e) =>
                                setEditJob((j) => ({
                                  ...j,
                                  title: e.target.value,
                                }))
                              }
                              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">
                              Category
                            </label>
                            <input
                              type="text"
                              name="category"
                              value={editJob.category}
                              onChange={(e) =>
                                setEditJob((j) => ({
                                  ...j,
                                  category: e.target.value,
                                }))
                              }
                              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">
                              Work Type
                            </label>
                            <input
                              type="text"
                              name="workType"
                              value={editJob.workType || editJob.type || ""}
                              onChange={(e) =>
                                setEditJob((j) => ({
                                  ...j,
                                  workType: e.target.value,
                                }))
                              }
                              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">
                              Shift
                            </label>
                            <input
                              type="text"
                              name="shift"
                              value={editJob.shift || ""}
                              onChange={(e) =>
                                setEditJob((j) => ({
                                  ...j,
                                  shift: e.target.value,
                                }))
                              }
                              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">
                              Date
                            </label>
                            <input
                              type="text"
                              name="date"
                              value={editJob.date || ""}
                              onChange={(e) =>
                                setEditJob((j) => ({
                                  ...j,
                                  date: e.target.value,
                                }))
                              }
                              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">
                              Salary
                            </label>
                            <input
                              type="number"
                              name="salary"
                              value={editJob.salary || ""}
                              onChange={(e) =>
                                setEditJob((j) => ({
                                  ...j,
                                  salary: e.target.value,
                                }))
                              }
                              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">
                              Duration
                            </label>
                            <input
                              type="text"
                              name="duration"
                              value={editJob.duration || ""}
                              onChange={(e) =>
                                setEditJob((j) => ({
                                  ...j,
                                  duration: e.target.value,
                                }))
                              }
                              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">
                              Description
                            </label>
                            <textarea
                              name="description"
                              value={editJob.description || ""}
                              onChange={(e) =>
                                setEditJob((j) => ({
                                  ...j,
                                  description: e.target.value,
                                }))
                              }
                              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                        </div>
                        {/* Requirements and Responsibilities */}
                        <div className="mt-4 grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700">
                              Requirements (comma separated)
                            </label>
                            <input
                              type="text"
                              name="requirement"
                              value={
                                editJob.requirement
                                  ? editJob.requirement.join(", ")
                                  : ""
                              }
                              onChange={(e) =>
                                setEditJob((j) => ({
                                  ...j,
                                  requirement: e.target.value
                                    .split(",")
                                    .map((s) => s.trim()),
                                }))
                              }
                              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">
                              Responsibilities (comma separated)
                            </label>
                            <input
                              type="text"
                              name="responsibility"
                              value={
                                editJob.responsibility
                                  ? editJob.responsibility.join(", ")
                                  : ""
                              }
                              onChange={(e) =>
                                setEditJob((j) => ({
                                  ...j,
                                  responsibility: e.target.value
                                    .split(",")
                                    .map((s) => s.trim()),
                                }))
                              }
                              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                        </div>
                        <div className="mt-6 flex justify-end gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setEditMode(false);
                              setEditJob(null);
                            }}
                            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                          >
                            Save Changes
                          </button>
                        </div>
                      </form>
                    </>
                  )}
                  {showApplicants && (
                    <>
                      <h3 className="text-lg font-bold text-gray-700 mb-4">
                        Applicants
                      </h3>
                      {viewModal.job.applicants &&
                      viewModal.job.applicants.length > 0 ? (
                        <ul className="space-y-4">
                          {viewModal.job.applicants.map((app, i) => {
                            const isAccepted =
                              app.status === "accepted" ||
                              applicantActions[i]?.status === "accepted";
                            const isRejected =
                              app.status === "rejected" ||
                              applicantActions[i]?.status === "rejected";
                            const isCompleted =
                              app.status === "completed" ||
                              applicantActions[i]?.status === "completed";
                            const rating =
                              applicantActions[i]?.rating ?? app.rating ?? 0;
                            return (
                              <li
                                key={i}
                                className="border-b pb-2 flex flex-col gap-2"
                              >
                                <div className="flex flex-col md:flex-row md:items-center md:gap-4">
                                  <div className="flex-1">
                                    <div className="font-semibold">
                                      {app.userId
                                        ? app.userId.name
                                        : app.name || app}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                      Email:{" "}
                                      {app.userId
                                        ? app.userId.email
                                        : app.email || ""}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                      Phone:{" "}
                                      {app.userId
                                        ? app.userId.phone
                                        : app.phone || ""}
                                    </div>
                                  </div>
                                  <div className="flex gap-2 mt-2 md:mt-0">
                                    {!isAccepted &&
                                      !isRejected &&
                                      !isCompleted && (
                                        <>
                                          <button
                                            className="px-3 py-1 rounded-lg text-xs font-semibold bg-green-100 text-green-700 hover:bg-green-200"
                                            onClick={async () => {
                                              const ok =
                                                await updateApplicantStatus(
                                                  viewModal.job._id,
                                                  app.userId?._id || app._id,
                                                  "accepted"
                                                );
                                              if (ok !== false) {
                                                setApplicantActions((a) => ({
                                                  ...a,
                                                  [i]: { status: "accepted" },
                                                }));
                                              }
                                            }}
                                          >
                                            Accept
                                          </button>
                                          <button
                                            className="px-3 py-1 rounded-lg text-xs font-semibold bg-red-100 text-red-700 hover:bg-red-200"
                                            onClick={async () => {
                                              const ok =
                                                await updateApplicantStatus(
                                                  viewModal.job._id,
                                                  app.userId?._id || app._id,
                                                  "rejected"
                                                );
                                              if (ok !== false) {
                                                setApplicantActions((a) => ({
                                                  ...a,
                                                  [i]: { status: "rejected" },
                                                }));
                                              }
                                            }}
                                          >
                                            Reject
                                          </button>
                                        </>
                                      )}
                                    {isAccepted && !isCompleted && (
                                      <button
                                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                                        onClick={async () => {
                                          const ok =
                                            await updateApplicantStatus(
                                              viewModal.job._id,
                                              app.userId?._id || app._id,
                                              "completed"
                                            );
                                          if (ok !== false) {
                                            setApplicantActions((a) => ({
                                              ...a,
                                              [i]: {
                                                ...a[i],
                                                status: "completed",
                                              },
                                            }));
                                          }
                                        }}
                                      >
                                        Completed
                                      </button>
                                    )}
                                  </div>
                                </div>
                                {/* Star rating and save for completed */}
                                {isCompleted && (
                                  <div className="flex items-center gap-3 mt-2">
                                    <span className="text-sm font-semibold">
                                      Rating:
                                    </span>
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <button
                                        key={star}
                                        type="button"
                                        onClick={() =>
                                          setApplicantActions((a) => ({
                                            ...a,
                                            [i]: { ...a[i], rating: star },
                                          }))
                                        }
                                      >
                                        <svg
                                          className={`w-6 h-6 ${
                                            rating >= star
                                              ? "text-yellow-400"
                                              : "text-gray-300"
                                          }`}
                                          fill="currentColor"
                                          viewBox="0 0 20 20"
                                        >
                                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                                        </svg>
                                      </button>
                                    ))}
                                    <button
                                      className="ml-4 px-3 py-1 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700"
                                      onClick={async () => {
                                        const ok = await rateApplicant(
                                          viewModal.job._id,
                                          app.userId?._id || app._id,
                                          rating
                                        );
                                        if (ok !== false) {
                                          setApplicantActions((a) => ({
                                            ...a,
                                            [i]: { ...a[i], saved: true },
                                          }));
                                        }
                                      }}
                                    >
                                      Save
                                    </button>
                                  </div>
                                )}
                                {/* Show status */}
                                <div className="mt-2 text-xs font-semibold">
                                  الحالة:
                                  {isCompleted && rating ? (
                                    <span className="ml-2 text-yellow-600">
                                      Completed ({rating} ⭐)
                                    </span>
                                  ) : isAccepted ? (
                                    <span className="ml-2 text-green-600">
                                      Accepted
                                    </span>
                                  ) : isRejected ? (
                                    <span className="ml-2 text-red-600">
                                      Rejected
                                    </span>
                                  ) : (
                                    <span className="ml-2 text-gray-500">
                                      Pending
                                    </span>
                                  )}
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      ) : (
                        <div>No applicants for this job.</div>
                      )}
                      <div className="flex justify-end mt-6">
                        <button
                          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                          onClick={() => setShowApplicants(false)}
                        >
                          Back
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
            {/* Edit Modal */}
            {editModal.open && (
              <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-lg relative">
                  <h3 className="text-lg font-bold text-gray-700 mb-4">
                    Edit Job Post
                  </h3>
                  <form onSubmit={handleSaveChanges}>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Title
                        </label>
                        <input
                          type="text"
                          name="title"
                          value={editModal.job.title}
                          onChange={handleEditChange}
                          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Salary
                        </label>
                        <input
                          type="text"
                          name="salary"
                          value={editModal.job.salary}
                          onChange={handleEditChange}
                          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      {/* Add other fields like type, duration if needed */}
                    </div>
                    <div className="mt-6 flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setEditModal({ open: false, job: null, index: null })
                        }
                        className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
            {/* Delete Confirmation Modal */}
            {deleteConfirm.open && (
              <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm relative">
                  <h3 className="text-lg font-bold text-gray-700 mb-2">
                    Confirm Deletion
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Are you sure you want to delete this job post?
                  </p>
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() =>
                        setDeleteConfirm({ open: false, index: null })
                      }
                      className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleDelete(deleteConfirm.index)}
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        {/* New Applicants */}

        {/* Create Job Opportunity Section */}
        {activeSection === "create_job" && (
          <CreateJobOpportunity addJob={addJob} navigate={navigate} />
        )}
        {/* Surveys Section */}
        {activeSection === "surveys" && (
          <div>
            <div className="flex gap-4 mb-6">
              <button
                className={`px-4 py-2 rounded-lg font-bold text-base transition-all duration-200 border-2 ${
                  surveyTab === "create"
                    ? "bg-[#1a2238] text-[#ffd700] border-[#ffd700] shadow"
                    : "bg-[#14213d] text-yellow-100 border-transparent hover:bg-[#1a2238] hover:text-[#ffd700]"
                }`}
                onClick={() => setSurveyTab("create")}
              >
                Create Survey
              </button>
              <button
                className={`px-4 py-2 rounded-lg font-bold text-base transition-all duration-200 border-2 ${
                  surveyTab === "all"
                    ? "bg-[#1a2238] text-[#ffd700] border-[#ffd700] shadow"
                    : "bg-[#14213d] text-yellow-100 border-transparent hover:bg-[#1a2238] hover:text-[#ffd700]"
                }`}
                onClick={() => setSurveyTab("all")}
              >
                All Published Surveys
              </button>
            </div>
            {surveyTab === "create" ? (
              <CreateSurvey onSurveyCreated={handleSurveyCreated} />
            ) : (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* User-created surveys */}
                  {loadingSurveys ? (
                    <div className="bg-white rounded-xl shadow p-8 text-gray-700">
                      Loading surveys...
                    </div>
                  ) : surveyError ? (
                    <div className="bg-white rounded-xl shadow p-8 text-red-600">
                      {surveyError}
                    </div>
                  ) : employerSurveys.length === 0 ? (
                    <div className="bg-white rounded-xl shadow p-8 text-gray-700">
                      No surveys published yet.
                    </div>
                  ) : (
                    employerSurveys.map((survey, idx) => (
                      <div
                        key={idx}
                        className="bg-[#14213d] rounded-xl shadow-lg p-5 flex flex-col gap-2 border-2 border-[#ffd700] text-yellow-100 hover:shadow-2xl transition-all duration-200 cursor-pointer"
                        onClick={() => handleOpenSurveyStats(survey._id)}
                      >
                        <div className="font-semibold text-yellow-300 mb-1 text-lg">
                          {survey.title}
                        </div>
                        <div className="text-yellow-50 mb-1">
                          {survey.description}
                        </div>
                        {survey.expiresAt && (
                          <div className="text-xs text-yellow-50">
                            Expires:{" "}
                            {new Date(survey.expiresAt).toLocaleDateString(
                              "en-US",
                              { year: "numeric", month: "long", day: "numeric" }
                            )}
                          </div>
                        )}
                        <div className="mt-2 text-xs text-yellow-50">
                          Questions :{" "}
                          <span className="text-yellow-200">
                            {survey.questions?.length || 0}
                          </span>
                        </div>
                        <div className="flex justify-end gap-2 mt-2">
                          <button
                            className="px-4 py-1.5 rounded-lg text-xs font-bold bg-yellow-300 text-[#14213d] hover:bg-yellow-400 shadow transition"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenSurveyStats(survey._id);
                            }}
                          >
                            View
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        )}
        {/* Survey statistics modal */}
        {surveyStatsModal.open && (
          <div className="fixed inset-0 bg-black/70 bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-[#14213d] rounded-xl shadow-lg p-8 w-full max-w-2xl relative overflow-y-auto max-h-[90vh] border-2 border-[#ffd700] text-yellow-50">
              <button
                className="absolute top-2 right-2 text-yellow-200 hover:text-yellow-400 text-2xl font-bold bg-[#1a2238] rounded-full w-10 h-10 flex items-center justify-center border-2 border-[#ffd700] shadow"
                onClick={() =>
                  setSurveyStatsModal({
                    open: false,
                    stats: null,
                    loading: false,
                    error: null,
                  })
                }
                title="Close"
              >
                &times;
              </button>
              {surveyStatsModal.loading ? (
                <div className="text-center py-12 text-lg text-yellow-200">
                  Loading statistics...
                </div>
              ) : surveyStatsModal.error ? (
                <div className="text-center text-red-400 py-12">
                  {surveyStatsModal.error}
                </div>
              ) : (
                surveyStatsModal.stats && (
                  <>
                    <h3 className="text-lg font-bold text-yellow-300 mb-2">
                      Survey Statistics:{" "}
                      <span className="text-yellow-100">
                        {surveyStatsModal.stats.survey.title}
                      </span>
                    </h3>
                    <div className="mb-4 text-yellow-50">
                      {surveyStatsModal.stats.survey.description}
                    </div>
                    <div className="mb-4 text-sm text-yellow-200">
                      Total responses:{" "}
                      <span className="font-bold">
                        {surveyStatsModal.stats.statistics.totalResponses}
                      </span>
                    </div>
                    {surveyStatsModal.stats.statistics.questions.map((q, i) => (
                      <div
                        key={i}
                        className="mb-8 bg-[#1a2238] rounded-lg p-4 border border-[#ffd700]"
                      >
                        <div className="font-semibold text-yellow-200 mb-2">
                          {i + 1}. {q.question}
                        </div>
                        {q.type === "checkbox" || q.type === "radio" ? (
                          <div className="bg-[#14213d] rounded-lg p-2">
                            <ResponsiveContainer width="100%" height={220}>
                              <BarChart
                                data={Object.entries(q.options).map(
                                  ([option, count]) => ({ option, count })
                                )}
                              >
                                <CartesianGrid
                                  strokeDasharray="3 3"
                                  stroke="#ffd700"
                                />
                                <XAxis
                                  dataKey="option"
                                  stroke="#ffd700"
                                  tick={{ fill: "#ffd700" }}
                                />
                                <YAxis
                                  allowDecimals={false}
                                  stroke="#ffd700"
                                  tick={{ fill: "#ffd700" }}
                                />
                                <Tooltip
                                  contentStyle={{
                                    background: "#1a2238",
                                    color: "#ffd700",
                                    border: "1px solid #ffd700",
                                  }}
                                />
                                <Legend wrapperStyle={{ color: "#ffd700" }} />
                                <Bar
                                  dataKey="count"
                                  fill="#ffd700"
                                  name="Answers"
                                />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        ) : q.type === "text" ? (
                          <div className="bg-[#14213d] rounded p-3 text-sm text-yellow-50">
                            <div className="mb-1 font-semibold text-yellow-200">
                              Text Answers:
                            </div>
                            <ul className="list-disc pl-6">
                              {q.textAnswers?.map((ans, idx) => (
                                <li key={idx}>{ans}</li>
                              ))}
                            </ul>
                          </div>
                        ) : q.type === "number" ? (
                          <div className="bg-[#14213d] rounded p-3 text-sm text-yellow-50">
                            <div>
                              Average:{" "}
                              <span className="font-bold text-yellow-200">
                                {q.average?.toFixed(2)}
                              </span>
                            </div>
                            <div>
                              Min:{" "}
                              <span className="font-bold text-yellow-200">
                                {q.min}
                              </span>
                            </div>
                            <div>
                              Max:{" "}
                              <span className="font-bold text-yellow-200">
                                {q.max}
                              </span>
                            </div>
                            <div className="mt-2">
                              All values:{" "}
                              <span className="text-yellow-200">
                                {q.allNumbers?.join(", ")}
                              </span>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </>
                )
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default EmployerDashboard;
