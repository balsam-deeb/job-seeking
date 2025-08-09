import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/LOGO.png";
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
import axios from "axios";

const cards = [
  {
    title: "Trust Wallet balance",
    content: "814.73 ETH",
    sub: "Last 24 hours",
    change: "+15.42 ETH",
  },
  {
    title: "Gumroad",
    content: "9,327",
    sub: "Total Revenue",
    change: "$7,921",
  },
  {
    title: "Screen time",
    content: "5.7 hours",
    sub: "Last week",
    change: "+48%",
  },
  {
    title: "S&P 500",
    content: "5,222.68",
    sub: "YTD",
    change: "+479.85 (10.12%)",
  },
  {
    title: "Most visited crypto",
    content: "1. Bitcoin\n2. Ethereum\n3. Solana",
    sub: "",
    change: "",
  },
  {
    title: "CMC Fear & Greed Index",
    content: "70 Greed",
    sub: "Last 24 hours",
    change: "",
  },
  { title: "Bills & Top-up", content: "Ready to pay", sub: "", change: "" },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [selectedSection, setSelectedSection] = useState("statistics");
  const [userTab, setUserTab] = useState("employer");
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Calendar helpers
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const currentDate = now.getDate();
  const currentDay = now.getDay();
  const daysCount = daysInMonth(currentYear, currentMonth);
  const firstDay = firstDayOfMonth(currentYear, currentMonth);

  // بيانات المستخدمين
  const [employers, setEmployers] = useState([]);
  const [employees, setEmployees] = useState([]);

  // جلب أصحاب العمل
  const fetchEmployers = async () => {
    try {
      const token = localStorage.getItem("token");
      // const token =
      //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4N2Y2MzJkZWJlYzQ2NmUzYjIzNDVlYSIsImlhdCI6MTc1MzI2NTQ1NCwiZXhwIjoxNzUzMzUxODU0fQ.fcw59MNlzoLCj5EePoX1w-y_SRyda031JU3hFgQmDB4";

      const res = await axios.get(
        "http://localhost:3333/api/admin/getEmployers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const formatted = res.data.map((emp) => ({
        id: emp._id,
        name: emp.name,
        email: emp.email,
        phone: emp.phone,
        address: emp.location?.coordinates
          ? `Lat: ${emp.location.coordinates[1]}, Lng: ${emp.location.coordinates[0]}`
          : "N/A",
        industry:
          emp.jobProfile.jobCategories.length > 0
            ? emp.jobProfile.jobCategories.join(", ")
            : "N/A",
        joined: new Date(emp.createdAt).toLocaleDateString(),
        active: emp.approved,
      }));
      setEmployers(formatted);
    } catch (error) {
      console.error("Failed to fetch employers:", error);
    }
  };

  // جلب الموظفين
  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem("token");
      // const token =
      //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4N2Y2MzJkZWJlYzQ2NmUzYjIzNDVlYSIsImlhdCI6MTc1MzI2NTQ1NCwiZXhwIjoxNzUzMzUxODU0fQ.fcw59MNlzoLCj5EePoX1w-y_SRyda031JU3hFgQmDB4";

      const res = await axios.get("http://localhost:3333/api/user/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const formatted = res.data
        .filter((emp) => emp.role === "seeker")
        .map((emp) => ({
          id: emp._id,
          name: emp.name,
          email: emp.email,
          phone: emp.phone,
          address: emp.location?.coordinates
            ? `Lat: ${emp.location.coordinates[1]}, Lng: ${emp.location.coordinates[0]}`
            : "N/A",
          position:
            emp.jobProfile.jobCategories.length > 0
              ? emp.jobProfile.jobCategories.join(", ")
              : "N/A",
          joined: new Date(emp.createdAt).toLocaleDateString(),
          approved: emp.approved,
        }));
      setEmployees(formatted);
    } catch (error) {
      console.error("Failed to fetch employees:", error);
    }
  };

  // جلب البيانات عند تغيير التبويب
  useEffect(() => {
    if (userTab === "employer") {
      fetchEmployers();
    } else {
      fetchEmployees();
    }
  }, [userTab]);

  // تفعيل/تعطيل صاحب العمل
  const handleToggleActive = async (userId) => {
    try {
      const token = localStorage.getItem("token");
      // const token =
      //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4N2Y2MzJkZWJlYzQ2NmUzYjIzNDVlYSIsImlhdCI6MTc1MzI2NTQ1NCwiZXhwIjoxNzUzMzUxODU0fQ.fcw59MNlzoLCj5EePoX1w-y_SRyda031JU3hFgQmDB4";

      await axios.patch(
        `http://localhost:3333/api/admin/users/${userId}/approve`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setEmployers((prev) =>
        prev.map((emp) =>
          emp.id === userId ? { ...emp, active: !emp.active } : emp
        )
      );
    } catch (error) {
      console.error("Failed to toggle active status:", error);
    }
  };

  // حذف صاحب العمل
  const handleDeleteEmployer = async (id) => {
    try {
      const token = localStorage.getItem("token");
      // const token =
      //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4N2Y2MzJkZWJlYzQ2NmUzYjIzNDVlYSIsImlhdCI6MTc1MzI2NTQ1NCwiZXhwIjoxNzUzMzUxODU0fQ.fcw59MNlzoLCj5EePoX1w-y_SRyda031JU3hFgQmDB4";

      const url = `http://localhost:3333/api/user/${id}`;
      await axios.delete(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setEmployers((prev) => prev.filter((emp) => emp.id !== id));
    } catch (error) {
      console.error("Failed to delete employer:", error);
    }
  };

  // حذف الموظف
  const handleDeleteEmployee = async (id) => {
    try {
      const token = localStorage.getItem("token");
      // const token =
      //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4N2Y2MzJkZWJlYzQ2NmUzYjIzNDVlYSIsImlhdCI6MTc1MzI2NTQ1NCwiZXhwIjoxNzUzMzUxODU0fQ.fcw59MNlzoLCj5EePoX1w-y_SRyda031JU3hFgQmDB4";

      const url = `http://localhost:3333/api/user/${id}`;
      await axios.delete(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    } catch (error) {
      console.error("Failed to delete employee:", error);
    }
  };

  // الإحصائيات
  const [stats, setStats] = useState({
    totalEmployee: 0,
    totalEmployer: 0,
    totalUsers: 0,
    totalRevenue: 0,
    bonusBudget: 0,
    jobsPosted: 0,
    hiredSuccess: 0,
    jobs: {
      available: 0,
      completed: 0,
      pending: 0,
    },
    mostActiveEmployer: "N/A",
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        // const token =
        //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4N2Y2MzJkZWJlYzQ2NmUzYjIzNDVlYSIsImlhdCI6MTc1MzI2NTQ1NCwiZXhwIjoxNzUzMzUxODU0fQ.fcw59MNlzoLCj5EePoX1w-y_SRyda031JU3hFgQmDB4";

        const res = await axios.get(
          "http://localhost:3333/api/admin/adminSee",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = res.data;
        setStats({
          totalEmployee: data.usersByRole.seekersCount || 0,
          totalEmployer: data.usersByRole.employersCount || 0,
          totalUsers: data.totalUsers || 0,
          totalRevenue: data.adminProfit || 0,
          bonusBudget: data.bonusBudget || 0,
          jobsPosted: data.totalJobs || 0,
          hiredSuccess: data.hiredSuccess || 0,
          jobs: {
            available: data.jobsStatus?.available || 0,
            completed: data.jobsStatus?.completed || 0,
            pending: data.jobsStatus?.pending || 0,
          },
          mostActiveEmployer:
            data.topEmployer?.employerName +
              " (" +
              data.topEmployer?.employerEmail +
              ")" || "N/A",
        });
      } catch (err) {
        console.error("فشل في جلب الإحصائيات", err);
      }
    };
    fetchStats();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Demo chart data
  const barData = [
    { name: "Jan", Jobs: 12, Hires: 8 },
    { name: "Feb", Jobs: 18, Hires: 12 },
    { name: "Mar", Jobs: 22, Hires: 15 },
    { name: "Apr", Jobs: 16, Hires: 10 },
    { name: "May", Jobs: 25, Hires: 20 },
    { name: "Jun", Jobs: 20, Hires: 17 },
  ];
  const lineData = [
    { name: "Week 1", Applicants: 40 },
    { name: "Week 2", Applicants: 55 },
    { name: "Week 3", Applicants: 48 },
    { name: "Week 4", Applicants: 62 },
  ];
  const pieData = [
    { name: "Available", value: stats.jobs.available },
    { name: "Completed", value: stats.jobs.completed },
    { name: "Pending", value: stats.jobs.pending },
  ];
  const pieColors = ["#ffd700", "#2563eb", "#14213d"];
  // Area chart for jobs status
  const areaJobsData = [
    { name: "Available", value: stats.jobs.available },
    { name: "Completed", value: stats.jobs.completed },
    { name: "Pending", value: stats.jobs.pending },
  ];
  // Radar chart for users
  const radarUsersData = [
    { type: "Employee", value: stats.totalEmployee },
    { type: "Employer", value: stats.totalEmployer },
    { type: "Total", value: stats.totalUsers },
  ];
  // Composed chart for jobs posted vs hired success
  const composedJobsData = [
    { name: "Jobs Posted", value: stats.jobsPosted },
    { name: "Hired Success", value: stats.hiredSuccess },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Sidebar */}
      <aside className="w-48 bg-[#14213d] flex flex-col items-center py-6 space-y-6 fixed top-0 left-0 h-screen z-40 overflow-y-auto">
        <Link to="/" className="block mb-8 mt-2">
          <img
            src={logo}
            alt="UpToYou Logo"
            className="h-28 w-auto object-contain"
            style={{ maxHeight: "120px", minHeight: "80px" }}
          />
        </Link>
        <nav className="flex flex-col gap-4 w-full px-4">
          <button
            className={`flex items-center gap-3 px-3 py-2 rounded transition font-semibold ${
              selectedSection === "statistics"
                ? "bg-[#1a2238] text-[#ffd700]"
                : "text-[#e5e5e5] hover:bg-[#1a2238]"
            }`}
            onClick={() => setSelectedSection("statistics")}
          >
            <span className="text-xl">
              {/* Bar chart icon */}
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect
                  x="3"
                  y="12"
                  width="4"
                  height="8"
                  rx="1"
                  className="fill-[#ffd700] opacity-60"
                />
                <rect
                  x="10"
                  y="8"
                  width="4"
                  height="12"
                  rx="1"
                  className="fill-[#ffd700] opacity-80"
                />
                <rect
                  x="17"
                  y="4"
                  width="4"
                  height="16"
                  rx="1"
                  className="fill-[#ffd700]"
                />
              </svg>
            </span>
            <span className="text-base font-medium">Statistics</span>
          </button>
          <button
            className={`flex items-center gap-3 px-3 py-2 rounded transition font-semibold ${
              selectedSection === "users"
                ? "bg-[#1a2238] text-[#ffd700]"
                : "text-[#e5e5e5] hover:bg-[#1a2238]"
            }`}
            onClick={() => setSelectedSection("users")}
          >
            <span className="text-xl">
              {/* Users group icon */}
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M17 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"
                  className="stroke-[#ffd700]"
                />
                <circle cx="9" cy="7" r="4" className="stroke-[#ffd700]" />
                <path
                  d="M23 20v-2a4 4 0 0 0-3-3.87"
                  className="stroke-[#ffd700]"
                />
                <path
                  d="M16 3.13a4 4 0 0 1 0 7.75"
                  className="stroke-[#ffd700]"
                />
              </svg>
            </span>
            <span className="text-base font-medium">All Users</span>
          </button>
        </nav>
        <div className="flex-1"></div>
        {/* Logout/door icon at bottom */}
        <button
          onClick={handleLogout}
          className="w-10 h-10 bg-[#1a2238] rounded-full flex items-center justify-center text-[#ffd700] border-2 border-[#ffd700] hover:bg-[#ffd700]/10 transition"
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
      {/* Main Content + Calendar */}
      <div className="flex-1 flex flex-row" style={{ marginLeft: "12rem" }}>
        <main className="flex-1 p-8 bg-[#f8fafc]">
          {selectedSection === "statistics" && (
            <div className="w-full bg-white rounded-2xl p-8 text-[#14213d] shadow-lg border border-[#ffd700]/30">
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Group 1: Users */}
                <div className="flex flex-col md:flex-row gap-6 w-full md:col-span-2">
                  <div className="flex-1 bg-[#14213d] rounded-xl p-5 flex flex-col gap-2 border-2 border-[#ffd700] shadow text-yellow-100">
                    <span className="text-yellow-300 font-semibold">
                      Total Users
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {stats.totalUsers}
                    </span>
                  </div>
                  <div className="flex-1 bg-[#14213d] rounded-xl p-5 flex flex-col gap-2 border-2 border-[#ffd700] shadow text-yellow-100">
                    <span className="text-yellow-300 font-semibold">
                      Total Employee
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {stats.totalEmployee}
                    </span>
                  </div>
                  <div className="flex-1 bg-[#14213d] rounded-xl p-5 flex flex-col gap-2 border-2 border-[#ffd700] shadow text-yellow-100">
                    <span className="text-yellow-300 font-semibold">
                      Total Employer
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {stats.totalEmployer}
                    </span>
                  </div>
                </div>
                {/* Group 2: Revenue */}
                <div className="flex flex-col md:flex-row gap-6 w-full md:col-span-2 mt-6">
                  <div className="flex-1 bg-[#14213d] rounded-xl p-5 flex flex-col gap-2 border-2 border-[#ffd700] shadow text-yellow-100">
                    <span className="text-yellow-300 font-semibold">
                      Total Revenue
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {stats.totalRevenue}
                    </span>
                  </div>
                  <div className="flex-1 bg-[#14213d] rounded-xl p-5 flex flex-col gap-2 border-2 border-[#ffd700] shadow text-yellow-100">
                    <span className="text-yellow-300 font-semibold">
                      Bonus Budget
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {stats.bonusBudget}
                    </span>
                  </div>
                </div>
                {/* Group 3: Jobs */}
                <div className="flex flex-col md:flex-row gap-6 w-full md:col-span-2 mt-6">
                  <div className="flex-1 bg-[#14213d] rounded-xl p-5 flex flex-col gap-2 border-2 border-[#ffd700] shadow text-yellow-100">
                    <span className="text-yellow-300 font-semibold">
                      Jobs Posted
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {stats.jobsPosted}
                    </span>
                  </div>
                  <div className="flex-1 bg-[#14213d] rounded-xl p-5 flex flex-col gap-2 border-2 border-[#ffd700] shadow text-yellow-100">
                    <span className="text-yellow-300 font-semibold">
                      Hired Success
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {stats.hiredSuccess}
                    </span>
                  </div>
                  <div className="flex-1 bg-[#14213d] rounded-xl p-5 flex flex-col gap-2 border-2 border-[#ffd700] shadow text-yellow-100">
                    <span className="text-yellow-300 font-semibold">
                      Number of Jobs
                    </span>
                    <span className="text-base">
                      Available:{" "}
                      <span className="font-bold text-white">
                        {stats.jobs.available}
                      </span>
                    </span>
                    <span className="text-base">
                      Completed:{" "}
                      <span className="font-bold text-white">
                        {stats.jobs.completed}
                      </span>
                    </span>
                    <span className="text-base">
                      Pending:{" "}
                      <span className="font-bold text-white">
                        {stats.jobs.pending}
                      </span>
                    </span>
                  </div>
                </div>
                <div className="bg-[#14213d] rounded-xl p-5 flex flex-col gap-2 border-2 border-[#ffd700] shadow text-yellow-100 md:col-span-2 mt-6">
                  <span className="text-yellow-300 font-semibold">
                    Most Employer Active per Month
                  </span>
                  <span className="text-2xl font-bold text-white">
                    {stats.mostActiveEmployer}
                  </span>
                </div>
              </div>
              {/* Charts Section */}
              <div className="mt-12 flex flex-col gap-8">
                {/* Bar Chart */}
                <div className="bg-white rounded-xl shadow p-4 border-2 border-[#ffd700] flex flex-col items-center">
                  <div className="font-bold text-[#14213d] mb-2">
                    Jobs & Hires (Last 6 Months)
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart
                      data={barData}
                      margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" stroke="#14213d" />
                      <YAxis stroke="#14213d" />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="Jobs" fill="#ffd700" name="Jobs" />
                      <Bar dataKey="Hires" fill="#2563eb" name="Hires" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                {/* Line Chart */}
                <div className="bg-white rounded-xl shadow p-4 border-2 border-[#ffd700] flex flex-col items-center">
                  <div className="font-bold text-[#14213d] mb-2">
                    Applicants Trend (This Month)
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart
                      data={lineData}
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
                        stroke="#ffd700"
                        strokeWidth={3}
                        dot={{ r: 5, fill: "#2563eb" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                {/* Pie Chart */}
                <div className="bg-white rounded-xl shadow p-4 border-2 border-[#ffd700] flex flex-col items-center">
                  <div className="font-bold text-[#14213d] mb-2">
                    Jobs Status Distribution
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={70}
                        label
                      >
                        {pieData.map((entry, idx) => (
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
              </div>
              {/* More Charts Section */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Area chart for jobs status */}
                <div className="bg-white rounded-xl shadow p-4 border-2 border-[#ffd700] flex flex-col items-center">
                  <div className="font-bold text-[#14213d] mb-2">
                    Jobs Status Area
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart
                      data={areaJobsData}
                      margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient
                          id="colorAreaJobs"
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
                        dataKey="value"
                        stroke="#ffd700"
                        fill="url(#colorAreaJobs)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                {/* Radar chart for users */}
                <div className="bg-white rounded-xl shadow p-4 border-2 border-[#ffd700] flex flex-col items-center">
                  <div className="font-bold text-[#14213d] mb-2">
                    Users Distribution
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <RadarChart
                      cx="50%"
                      cy="50%"
                      outerRadius="80%"
                      data={radarUsersData}
                    >
                      <PolarGrid />
                      <PolarAngleAxis dataKey="type" stroke="#14213d" />
                      <PolarRadiusAxis stroke="#14213d" />
                      <Radar
                        name="Users"
                        dataKey="value"
                        stroke="#ffd700"
                        fill="#ffd700"
                        fillOpacity={0.4}
                      />
                      <Legend />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                {/* Composed chart for jobs posted vs hired success */}
                <div className="bg-white rounded-xl shadow p-4 border-2 border-[#ffd700] flex flex-col items-center md:col-span-2">
                  <div className="font-bold text-[#14213d] mb-2">
                    Jobs Posted vs Hired Success
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <ComposedChart
                      data={composedJobsData}
                      margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" stroke="#14213d" />
                      <YAxis stroke="#14213d" />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" barSize={40} fill="#ffd700" />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#2563eb"
                        strokeWidth={3}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
          {selectedSection === "users" && (
            <div className="w-full bg-white rounded-2xl p-8 text-[#14213d] shadow-lg border border-[#ffd700]/30">
              {/* Sub-navbar */}
              <div className="flex justify-center mb-8">
                <div className="inline-flex bg-[#e5e5e5] rounded-lg overflow-hidden shadow border border-[#ffd700]/20">
                  <button
                    className={`px-6 py-2 text-sm font-semibold focus:outline-none transition-colors duration-200 ${
                      userTab === "employer"
                        ? "bg-[#ffd700] text-[#14213d]"
                        : "text-[#14213d] hover:bg-[#ffd700]/20"
                    }`}
                    onClick={() => setUserTab("employer")}
                  >
                    <span className="inline-flex items-center gap-1">
                      {/* Modern office/building icon */}
                      <svg
                        className="w-5 h-5 mr-1"
                        fill="none"
                        stroke="#14213d"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <rect x="3" y="7" width="7" height="13" rx="2" />
                        <rect x="14" y="3" width="7" height="17" rx="2" />
                        <path
                          d="M7 10v2M7 14v2M18 6v2M18 10v2M18 14v2"
                          strokeLinecap="round"
                        />
                      </svg>
                      All Employer
                    </span>
                  </button>
                  <button
                    className={`px-6 py-2 text-sm font-semibold focus:outline-none transition-colors duration-200 ${
                      userTab === "employee"
                        ? "bg-[#ffd700] text-[#14213d]"
                        : "text-[#14213d] hover:bg-[#ffd700]/20"
                    }`}
                    onClick={() => setUserTab("employee")}
                  >
                    <span className="inline-flex items-center gap-1">
                      {/* Modern user/group icon */}
                      <svg
                        className="w-5 h-5 mr-1"
                        fill="none"
                        stroke="#14213d"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <circle cx="8" cy="8" r="3.5" />
                        <circle cx="16" cy="11" r="3" />
                        <path d="M2 20c0-2.5 3-4.5 6-4.5s6 2 6 4.5" />
                        <path d="M13 20c0-1.5 1.5-2.5 3-2.5s3 1 3 2.5" />
                      </svg>
                      All Employee
                    </span>
                  </button>
                </div>
              </div>
              {/* User List */}
              <div>
                {userTab === "employer" && (
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <span className="text-2xl">
                        {/* Building/office SVG icon */}
                        <svg
                          className="w-7 h-7"
                          fill="none"
                          stroke="#14213d"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <rect x="3" y="7" width="7" height="13" rx="2" />
                          <rect x="14" y="3" width="7" height="17" rx="2" />
                          <path
                            d="M7 10v2M7 14v2M18 6v2M18 10v2M18 14v2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                      Employers
                    </h3>
                    <div className="w-full">
                      <div className="grid grid-cols-7 gap-2 bg-[#14213d] text-[#ffd700] rounded-t-lg px-2 py-2 text-sm font-semibold">
                        <div>Name</div>
                        <div>Email</div>
                        <div>Phone</div>
                        <div>Address</div>
                        <div>Industry</div>
                        <div>Joined</div>
                        <div className="text-center">Actions</div>
                      </div>
                      {employers.map((emp) => (
                        <div
                          key={emp.id}
                          className="grid grid-cols-7 gap-2 items-center border-b border-gray-700 px-2 py-2 text-sm"
                        >
                          <div className="font-medium break-words">
                            {emp.name}
                          </div>
                          <div className="break-words">{emp.email}</div>
                          <div className="break-words">{emp.phone}</div>
                          <div className="break-words">{emp.address}</div>
                          <div className="break-words">{emp.industry}</div>
                          <div className="break-words">{emp.joined}</div>
                          <div className="flex flex-col gap-2 items-center">
                            <button
                              className={`px-2 py-1 rounded text-xs font-semibold w-20 ${
                                emp.active
                                  ?"bg-gray-500 text-white hover:bg-gray-600":  "bg-green-600 text-white hover:bg-green-700"
                              
                              }`}
                              onClick={() => handleToggleActive(emp.id)}
                            >
                              {emp.active ? "Non Active" : "Active"}
                            </button>
                            <button
                              className="px-2 py-1 rounded text-xs font-semibold bg-red-600 text-white hover:bg-red-700 w-20"
                              onClick={() => handleDeleteEmployer(emp.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {userTab === "employee" && (
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <span className="text-2xl">
                        {/* User/person SVG icon */}
                        <svg
                          className="w-7 h-7"
                          fill="none"
                          stroke="#14213d"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <circle cx="12" cy="8" r="4" />
                          <path d="M4 20c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                        </svg>
                      </span>
                      Employees
                    </h3>
                    <div className="w-full">
                      <div className="grid grid-cols-7 gap-2 bg-[#14213d] text-[#ffd700] rounded-t-lg px-2 py-2 text-sm font-semibold">
                        <div>Name</div>
                        <div>Email</div>
                        <div>Phone</div>
                        <div>Address</div>
                        <div>Position</div>
                        <div>Joined</div>
                        <div className="text-center">Actions</div>
                      </div>
                      {employees.map((emp) => (
                        <div
                          key={emp.id}
                          className="grid grid-cols-7 gap-2 items-center border-b border-gray-700 px-2 py-2 text-sm"
                        >
                          <div className="font-medium break-words">
                            {emp.name}
                          </div>
                          <div className="break-words">{emp.email}</div>
                          <div className="break-words">{emp.phone}</div>
                          <div className="break-words">{emp.address}</div>
                          <div className="break-words">{emp.position}</div>
                          <div className="break-words">{emp.joined}</div>
                          <div className="flex flex-col gap-2 items-center">
                            <button
                              className="px-2 py-1 rounded text-xs font-semibold bg-red-600 text-white hover:bg-red-700 w-20"
                              onClick={() => handleDeleteEmployee(emp.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
        {/* Calendar Sidebar */}
        <aside className="w-80 min-w-[320px] max-w-xs bg-[#14213d] p-6 text-[#ffd700] flex flex-col ml-4 mt-8 h-fit self-start sticky top-8 border border-[#ffd700]/30">
          {/* Digital Clock */}
          <div className="flex flex-col items-center mb-4">
            <div className="text-3xl font-mono font-bold tracking-widest">
              {now.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </div>
            <div className="text-xs mt-1">
              {monthNames[currentMonth]} {currentDate}, {currentYear}
            </div>
          </div>
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-2">
            <button
              className="text-[#ffd700]/60 hover:text-[#ffd700] text-xl"
              disabled
            >
              &#8592;
            </button>
            <div className="font-semibold text-lg">
              {monthNames[currentMonth]} {currentYear}
            </div>
            <button
              className="text-[#ffd700]/60 hover:text-[#ffd700] text-xl"
              disabled
            >
              &#8594;
            </button>
          </div>
          {/* Days of week */}
          <div className="grid grid-cols-7 gap-1 text-xs text-[#ffd700]/80 mb-2">
            <div className="text-center">Su</div>
            <div className="text-center">Mo</div>
            <div className="text-center">Tu</div>
            <div className="text-center">We</div>
            <div className="text-center">Th</div>
            <div className="text-center">Fr</div>
            <div className="text-center">Sa</div>
          </div>
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 text-sm mb-4">
            {/* Empty slots before the 1st */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={"empty-" + i}></div>
            ))}
            {/* Days of the month */}
            {Array.from({ length: daysCount }).map((_, i) => {
              const day = i + 1;
              const isToday =
                day === currentDate &&
                now.getMonth() === currentMonth &&
                now.getFullYear() === currentYear;
              return (
                <div
                  key={day}
                  className={`text-center py-1 rounded ${
                    isToday
                      ? "bg-[#ffd700] text-[#14213d] font-bold border-2 border-[#ffd700]"
                      : ""
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
          {/* Removed next event and event box below calendar */}
        </aside>
      </div>
    </div>
  );
};

export default AdminDashboard;
