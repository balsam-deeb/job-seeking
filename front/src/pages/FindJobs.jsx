import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import JobDetailsModal from "../components/JobDetailsModal";
import axios from "axios";

const FindJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(false);
  // Filter states
  const [filterDate, setFilterDate] = useState("");
  const [filterWorkType, setFilterWorkType] = useState("");
  const [filterShift, setFilterShift] = useState("");
  const [includeLocation, setIncludeLocation] = useState(false);
  // Pagination states
  const [page, setPage] = useState(1);
  const jobsPerPage = 8;
  const isLoggedIn = !!localStorage.getItem("token");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      let res;
      if (token) {
        res = await axios.get("http://localhost:3333/api/jobs/personalized", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          params: {
            workType: filterWorkType || undefined,
            shift: filterShift || undefined,
            date: filterDate || undefined,
            includeLocation,
          },
        });
        setJobs(res.data.data.jobs);
      } else {
        res = await axios.get("http://localhost:3333/api/jobs");
        setJobs(res.data.data);
      }
    } catch (err) {
      console.error("Error fetching jobs:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [filterDate, filterWorkType, filterShift, includeLocation]);

  // Pagination logic
  const totalPages = Math.ceil(jobs.length / jobsPerPage);
  const paginatedJobs = isLoggedIn
    ? showAll
      ? jobs
      : jobs.slice(0, 8)
    : jobs.slice((page - 1) * jobsPerPage, page * jobsPerPage);

  const handleViewDetails = (job) => {
    setSelectedJob(job);
    setModalOpen(true);
  };

  // أيقونات التصنيفات (نفس منطق FeaturedJobsSection)
  const categoryIconMap = {
    restaurant: "🍽️",
    shop: "🛒",
    delivery: "🚚",
    cleaning: "🧹",
    babysitting: "🧒",
    event: "🎉",
    security: "🛡️",
    tutoring: "📚",
    construction: "🏗️",
    freelance: "💻",
    hairbeauty: "💇‍♀️",
    elderlycare: "🧓",
    gardening: "🌱",
    moving: "📦",
    techsupport: "🖥️",
    cooking: "👩‍🍳",
    photography: "📷",
    care: "🤝",
  };
  function getCategoryIcon(category) {
    if (!category) return "💼";
    const key = category.replace(/\s/g, "").toLowerCase();
    return categoryIconMap[key] || "💼";
  }

  return (
    <div className="bg-gradient-to-br from-yellow-50 via-blue-50 to-white min-h-screen flex flex-col pt-20">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full py-12 px-4 md:px-0 flex gap-8">
        {/* Sidebar Filters */}
        <aside className="hidden md:block w-72 flex-shrink-0">
          <div className="bg-white/90 rounded-2xl shadow-xl p-8 sticky top-28 border border-yellow-100">
            <h3 className="text-xl font-bold text-blue-900 mb-8 tracking-tight">
              Filters
            </h3>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date
              </label>
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-gray-700 focus:ring-2 focus:ring-yellow-300"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Work Type
              </label>
              <select
                value={filterWorkType}
                onChange={(e) => setFilterWorkType(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-gray-700 focus:ring-2 focus:ring-yellow-300"
              >
                <option value="">All</option>
                <option value="daily">Daily</option>
                <option value="temporary">Temporary</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Shift
              </label>
              <select
                value={filterShift}
                onChange={(e) => setFilterShift(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-gray-700 focus:ring-2 focus:ring-yellow-300"
              >
                <option value="">All</option>
                <option value="morning">Morning</option>
                <option value="evening">Evening</option>
                <option value="full">Full Time</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={includeLocation}
                  onChange={(e) => setIncludeLocation(e.target.checked)}
                />
                Include Nearby Jobs (within 10km)
              </label>
            </div>
            <button
              className="w-full mt-2 bg-blue-900 text-white font-semibold py-2 rounded-lg hover:bg-blue-950 transition"
              onClick={() => {
                setFilterDate("");
                setFilterWorkType("");
                setFilterShift("");
                setIncludeLocation(false);
              }}
            >
              Clear Filters
            </button>
          </div>
        </aside>
        {/* Jobs Listing */}
        <section className="flex-1">
          <h1 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-10 tracking-tight">
            All Job Offers
          </h1>
          {loading ? (
            <div className="text-center text-gray-600 py-20 text-lg">
              Loading jobs...
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {paginatedJobs.map((job, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-lg transition flex flex-col gap-3"
                >
                  {/* Category Icon */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {job.workType || "N/A"}
                    </span>
                    <span className="text-2xl">
                      {getCategoryIcon(job.category)}
                    </span>
                  </div>
                  <div className="font-bold text-lg text-gray-900 mb-1">
                    {job.title}
                  </div>
                  <div className="flex items-center justify-start">
                    <div className="flex items-center justify-center mb-2">
                      <span className="text-3xl md:text-4xl">
                        {getCategoryIcon(job.category)}
                      </span>
                    </div>
                    <div className="text-sm text-yellow-500 font-medium mb-1">
                      {job.category}
                    </div>
                  </div>
                  <div className="text-sm text-blue-800 font-medium mb-1">
                    {job.employerId?.name || "Unknown Company"}
                  </div>
                  <div className="flex items-center text-xs text-gray-500 gap-2 mb-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4 inline"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8c-1.657 0-3 1.343-3 3 0 1.306.835 2.417 2 2.83V17h2v-3.17c1.165-.413 2-1.524 2-2.83 0-1.657-1.343-3-3-3z"
                      />
                    </svg>
                    {job.salary ? `${job.salary} SYP` : "Salary N/A"}
                  </div>
                  <div className="flex items-center text-xs text-gray-500 gap-2 mb-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4 inline"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M9 20H4v-2a3 3 0 015.356-1.857M15 11a4 4 0 10-8 0 4 4 0 008 0z"
                      />
                    </svg>
                    {job.applicants?.length || 0} applicants
                  </div>
                  <button
                    className="cursor-pointer w-full bg-yellow-400 text-blue-950 rounded-md py-2 px-6 text-sm font-semibold shadow hover:bg-yellow-500 transition-all duration-200 mx-auto"
                    onClick={() => handleViewDetails(job)}
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          )}
          {/* Pagination controls */}
          {!isLoggedIn && totalPages > 1 && (
            <div className="flex justify-center gap-2 mb-8">
              <button
                className="px-3 py-1 rounded bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 disabled:opacity-50"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                aria-label="Previous page"
              >
                <span className="text-lg">◀</span>
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  className={`px-3 py-1 rounded font-semibold ${
                    page === i + 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                className="px-3 py-1 rounded bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 disabled:opacity-50"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                aria-label="Next page"
              >
                <span className="text-lg">▶</span>
              </button>
            </div>
          )}
          <JobDetailsModal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            job={selectedJob}
          />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FindJobs;
