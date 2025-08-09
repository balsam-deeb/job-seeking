import React, { useState, useEffect } from "react";
import axios from "axios"; // تأكد أنك مثبت axios: npm install axios
import JobDetailsModal from "./JobDetailsModal";

// Category icon mapping (from CategorySection)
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

function getCategoryIcon(category, apiName) {
  // Try apiName (if provided), then lowercased category, then default
  if (apiName && categoryIconMap[apiName.toLowerCase()]) {
    return categoryIconMap[apiName.toLowerCase()];
  }
  if (category && categoryIconMap[category.replace(/\s/g, "").toLowerCase()]) {
    return categoryIconMap[category.replace(/\s/g, "").toLowerCase()];
  }
  return "💼";
}

const FeaturedJobsSection = ({ filteredJobs, filterState }) => {
  const [jobs, setJobs] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // فلترة محلية
  const [date, setDate] = useState("");
  const [workType, setWorkType] = useState("");
  const [shift, setShift] = useState("");
  const [localFiltered, setLocalFiltered] = useState(null);
  const [useLocalFilter, setUseLocalFilter] = useState(false);

  // عند قدوم filteredJobs جديدة من الأعلى، حدّث الفلاتر المحلية لتتطابق مع الفلاتر المختارة من الأعلى
  useEffect(() => {
    if (filterState) {
      setDate(filterState.date || "");
      setWorkType(filterState.workType || "");
      setShift(filterState.shift || "");
    }
  }, [filterState]);

  // جلب الوظائف من API (أو من الفلترة من الأعلى)
  useEffect(() => {
    if (!filteredJobs) {
      const fetchJobs = async () => {
        try {
          setLoading(true);
          const response = await axios.get("http://localhost:3333/api/jobs");
          if (response.data.success) {
            setJobs(response.data.data);
          } else {
            setError("Failed to fetch jobs");
          }
        } catch (err) {
          setError("Error fetching jobs");
        } finally {
          setLoading(false);
        }
      };
      fetchJobs();
    }
  }, [filteredJobs]);

  // إذا تغيرت filteredJobs من الأعلى، أعد ضبط الفلترة المحلية
  useEffect(() => {
    setUseLocalFilter(false);
    setLocalFiltered(null);
  }, [filteredJobs]);

  // دالة البحث/الفلترة المحلية
  const handleLocalSearch = async () => {
    try {
      const queryParams = new URLSearchParams();
      if (date) queryParams.append("date", date);
      if (workType) queryParams.append("workType", workType);
      if (shift) queryParams.append("shift", shift);
      const response = await axios.get(
        `http://localhost:3333/api/jobs?${queryParams.toString()}`
      );
      if (response.data.success) {
        setLocalFiltered(response.data.data);
      } else {
        setLocalFiltered([]);
      }
      setUseLocalFilter(true);
    } catch (err) {
      setLocalFiltered([]);
      setUseLocalFilter(true);
    }
  };

  // دوال توليد افتراضية
  function getDefaultRequirements(job) {
    if (Array.isArray(job.requirement) && job.requirement.length > 0)
      return job.requirement;
    return [
      "Previous experience in a similar role is a plus",
      "Good communication skills",
      "Ability to work under pressure",
      "Team player",
      "Basic knowledge relevant to the job category",
    ];
  }
  function getDefaultResponsibilities(job) {
    if (Array.isArray(job.responsibility) && job.responsibility.length > 0)
      return job.responsibility;
    return [
      "Perform daily job duties as assigned",
      "Follow company policies and procedures",
      "Maintain a positive attitude with customers and team",
      "Report to supervisor/manager as required",
    ];
  }

  // استخدم الفلترة المحلية إذا كانت مفعلة، ثم filteredJobs من الأعلى، ثم كل الوظائف
  const jobsToShow =
    useLocalFilter && localFiltered !== null
      ? localFiltered
      : filteredJobs !== null
      ? filteredJobs
      : jobs;
  const visibleJobs = showAll ? jobsToShow : jobsToShow.slice(0, 8);

  const handleViewDetails = (job) => {
    // نضيف الحقول الافتراضية إذا لم تكن موجودة
    const jobWithDefaults = {
      ...job,
      requirement: getDefaultRequirements(job),
      responsibility: getDefaultResponsibilities(job),
    };
    setSelectedJob(jobWithDefaults);
    setModalOpen(true);
  };

  if (loading && filteredJobs === null)
    return <div className="text-center py-20">Loading jobs...</div>;
  if (error && filteredJobs === null)
    return <div className="text-center py-20 text-red-600">{error}</div>;
  // &&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&
  return (
    <section className="py-12 px-4 md:px-0">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
          Featured Job Offers
        </h2>
        {/* واجهة الفلترة تظهر فقط إذا كان هناك فلترة من الأعلى أو من تحت، أو إذا تم تغيير أي فلتر محلي */}
        {(filteredJobs !== null ||
          localFiltered !== null ||
          date ||
          workType ||
          shift) && (
          <div className="flex items-center w-full max-w-xl mb-6 rounded-full bg-white shadow-md overflow-hidden gap-2 px-2 py-2 mx-auto">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="px-4 py-2 rounded-full border border-gray-200 focus:outline-none text-gray-700 bg-white min-w-[120px]"
            />
            <select
              value={workType}
              onChange={(e) => setWorkType(e.target.value)}
              className="px-4 py-2 rounded-full border border-gray-200 focus:outline-none text-gray-700 bg-white min-w-[120px]"
            >
              <option value="">Work type</option>
              <option value="daily">Daily</option>
              <option value="temporary">Temporary</option>
            </select>
            <select
              value={shift}
              onChange={(e) => setShift(e.target.value)}
              className="px-4 py-2 rounded-full border border-gray-200 focus:outline-none text-gray-700 bg-white min-w-[120px]"
            >
              <option value="">Shift</option>
              <option value="morning">Morning</option>
              <option value="evening">Evening</option>
              <option value="full">Full Time</option>
            </select>
            <button
              onClick={handleLocalSearch}
              className="bg-blue-900 hover:bg-blue-950 transition text-white px-6 py-2 rounded-full font-semibold ml-2 shadow"
            >
              Search
            </button>
          </div>
        )}
        {/* نهاية واجهة الفلترة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {visibleJobs.length === 0 && <p>No jobs found.</p>}
          {visibleJobs.map((job) => (
            <div
              key={job._id}
              className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-lg transition flex flex-col gap-3"
            >
              {/* Category Icon */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {job.workType || "N/A"}
                </span>
                <span className="text-2xl">
                  {getCategoryIcon(job.category, job.category)}
                </span>
              </div>
              <div className="font-bold text-lg text-gray-900 mb-1">
                {job.title}
              </div>
              <div className=" flex items-center justify-start">
                <div className="flex items-center justify-center mb-2">
                  <span className="text-3xl md:text-4xl">
                    {getCategoryIcon(job.category, job.apiName)}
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
                className=" cursor-pointer w-full bg-yellow-400 text-blue-950 rounded-md py-2 px-6 text-sm font-semibold shadow hover:bg-yellow-500 transition-all duration-200 mx-auto"
                onClick={() => handleViewDetails(job)}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          <button
            className="bg-blue-900 text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-950 transition"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? "Show Less" : "All Job Offers"}
          </button>
        </div>
      </div>
      <JobDetailsModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        job={selectedJob}
      />
    </section>
  );
};

export default FeaturedJobsSection;
