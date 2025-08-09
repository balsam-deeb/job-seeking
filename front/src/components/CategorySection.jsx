import React, { useState, useEffect } from "react";
import axios from "axios";
import JobDetailsModal from "./JobDetailsModal";

const initialCategories = [
  {
    name: "Restaurant",
    icon: "🍽️",
    desc: "Food & Beverage",
    apiName: "restaurant",
  },
  { name: "Shop", icon: "🛒", desc: "Retail & Sales", apiName: "shop" },
  {
    name: "Delivery",
    icon: "🚚",
    desc: "Delivery Services",
    apiName: "delivery",
  },
  {
    name: "Cleaning",
    icon: "🧹",
    desc: "Cleaning Services",
    apiName: "cleaning",
  },
  {
    name: "Babysitting",
    icon: "🧒",
    desc: "Child Care",
    apiName: "babysitting",
  },
  {
    name: "Event Help",
    icon: "🎉",
    desc: "Event Assistance",
    apiName: "event",
  },
  {
    name: "Security",
    icon: "🛡️",
    desc: "Security Services",
    apiName: "security",
  },
  {
    name: "Tutoring",
    icon: "📚",
    desc: "Education & Tutoring",
    apiName: "tutoring",
  },
  {
    name: "Construction",
    icon: "🏗️",
    desc: "Construction Work",
    apiName: "construction",
  },
  {
    name: "Freelance",
    icon: "💻",
    desc: "Freelance Projects",
    apiName: "freelance",
  },
  {
    name: "Hair & Beauty",
    icon: "💇‍♀️",
    desc: "Beauty Services",
    apiName: "hairbeauty",
  },
  {
    name: "Elderly Care",
    icon: "🧓",
    desc: "Elderly Care",
    apiName: "elderlycare",
  },
  { name: "Gardening", icon: "🌱", desc: "Gardening", apiName: "gardening" },
  { name: "Moving", icon: "📦", desc: "Moving Help", apiName: "moving" },
  {
    name: "Tech Support",
    icon: "🖥️",
    desc: "Technical Support",
    apiName: "techsupport",
  },
  { name: "Cooking", icon: "👩‍🍳", desc: "Cooking", apiName: "cooking" },
  {
    name: "Photography",
    icon: "📷",
    desc: "Photography",
    apiName: "photography",
  },
  { name: "Care", icon: "🤝", desc: "General Care", apiName: "care" },
];

const CategorySection = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAllJobs, setShowAllJobs] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [categoryCounts, setCategoryCounts] = useState({});

  const visibleCategories = showAll
    ? initialCategories
    : initialCategories.slice(0, 6);
  const visibleJobs = showAllJobs ? jobs : jobs.slice(0, 8);

  useEffect(() => {
    axios
      .get("http://localhost:3333/api/jobs/category-counts")
      .then((res) => {
        if (res.data.success) {
          setCategoryCounts(res.data.data || {});
        }
      })
      .catch(() => {
        setCategoryCounts({});
      });
  }, []);

  useEffect(() => {
    if (!selectedCategory) {
      setJobs([]);
      return;
    }

    setLoading(true);
    axios
      .get(`http://localhost:3333/api/jobs?category=${selectedCategory}`)
      .then((res) => {
        setJobs(res.data.success ? res.data.data : []);
        setLoading(false);
      })
      .catch(() => {
        setJobs([]);
        setLoading(false);
      });
  }, [selectedCategory]);

  const handleViewDetails = (job) => {
    setSelectedJob(job);
    setModalOpen(true);
  };

  return (
    <>
      {/* Categories Section */}
      <section className="bg-white py-12 px-4 md:px-0">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Search by Category
            </h2>
            <button
              className="text-blue-600 font-semibold hover:underline text-sm"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? "Show Less" : "All Categories"}
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {visibleCategories.map((cat) => (
              <div
                key={cat.name}
                onClick={() => setSelectedCategory(cat.apiName)}
                className={`cursor-pointer bg-[#14213d] rounded-2xl p-6 flex flex-col items-center shadow-md border border-yellow-200 transition-transform duration-200 ease-out transform hover:scale-105 hover:shadow-2xl
                  ${
                    selectedCategory === cat.apiName
                      ? "ring-4 ring-yellow-300"
                      : ""
                  }
                `}
              >
                <div className="text-3xl mb-2">
                  {cat.apiName === "restaurant" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M4 3v7a4 4 0 004 4v7" />
                      <path d="M8 21h8" />
                      <path d="M20 3v7a4 4 0 01-4 4v7" />
                    </svg>
                  )}
                  {cat.apiName === "shop" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3 9l1.5 13h15L21 9" />
                      <path d="M5 9V6a7 7 0 0114 0v3" />
                      <path d="M9 22V12h6v10" />
                    </svg>
                  )}
                  {cat.apiName === "delivery" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3 17v-6a1 1 0 011-1h13a1 1 0 011 1v6" />
                      <circle cx="7.5" cy="17.5" r="2.5" />
                      <circle cx="17.5" cy="17.5" r="2.5" />
                      <path d="M21 17v-3a1 1 0 00-1-1h-4" />
                    </svg>
                  )}
                  {cat.apiName === "cleaning" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3 21h18" />
                      <path d="M19 21V7a2 2 0 00-2-2H7a2 2 0 00-2 2v14" />
                      <path d="M9 21V9h6v12" />
                    </svg>
                  )}
                  {cat.apiName === "babysitting" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="7" r="4" />
                      <path d="M5.5 21a7.5 7.5 0 0113 0" />
                    </svg>
                  )}
                  {cat.apiName === "event" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M2 7h20M2 12h20M2 17h20" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                  {cat.apiName === "security" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l7 4v6c0 5.25-3.5 10-7 10s-7-4.75-7-10V6z" />
                    </svg>
                  )}
                  {cat.apiName === "tutoring" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <rect x="3" y="4" width="18" height="16" rx="2" />
                      <path d="M16 2v4" />
                      <path d="M8 2v4" />
                    </svg>
                  )}
                  {cat.apiName === "construction" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <rect x="3" y="11" width="18" height="10" rx="2" />
                      <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                  )}
                  {cat.apiName === "freelance" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 3v4" />
                      <path d="M8 3v4" />
                    </svg>
                  )}
                  {cat.apiName === "hairbeauty" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20 21V7a2 2 0 00-2-2H6a2 2 0 00-2 2v14" />
                      <path d="M9 21V9h6v12" />
                    </svg>
                  )}
                  {cat.apiName === "elderlycare" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="7" r="4" />
                      <path d="M5.5 21a7.5 7.5 0 0113 0" />
                    </svg>
                  )}
                  {cat.apiName === "gardening" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 22V2" />
                      <path d="M17 7a5 5 0 01-10 0" />
                    </svg>
                  )}
                  {cat.apiName === "moving" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 3v4" />
                      <path d="M8 3v4" />
                    </svg>
                  )}
                  {cat.apiName === "techsupport" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 3v4" />
                      <path d="M8 3v4" />
                    </svg>
                  )}
                  {cat.apiName === "cooking" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2a7 7 0 017 7v7a7 7 0 01-14 0V9a7 7 0 017-7z" />
                    </svg>
                  )}
                  {cat.apiName === "photography" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="13" r="4" />
                      <path d="M2 7h4l2-3h8l2 3h4" />
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                    </svg>
                  )}
                  {cat.apiName === "care" && (
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="#F3C623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 21C12 21 4 13.5 4 8.5A4.5 4.5 0 0112 4a4.5 4.5 0 018 4.5C20 13.5 12 21 12 21z" />
                    </svg>
                  )}
                </div>
                <div className="font-semibold text-yellow-100 text-center mb-1">
                  {cat.name}
                </div>
                <div className="text-xs text-yellow-200 mb-1 text-center">
                  {cat.desc}
                </div>
                <div className="text-xs text-yellow-300 font-semibold">
                  {categoryCounts[cat.apiName] || 0} open positions
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      {/* <section className="flex-1 max-w-7xl mx-auto px-4 md:px-0">
        {selectedCategory && (
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Jobs in{" "}
            {selectedCategory.charAt(0).toUpperCase() +
              selectedCategory.slice(1)}
          </h1>
        )}

        {loading ? (
          <div className="text-center text-gray-600">Loading jobs...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
            {selectedCategory && visibleJobs.length === 0 ? (
              <p className="text-gray-600 col-span-full text-center">
                No jobs available for this category.
              </p>
            ) : (
              visibleJobs.map((job, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-lg transition flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {job.workType}
                    </span>
                    <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {job.shift}
                    </span>
                  </div>
                  <div className="font-bold text-lg text-gray-900 mb-1">
                    {job.title}
                  </div>
                  <div className="text-sm text-blue-700 font-medium mb-1">
                    {job.category}
                  </div>
                  <div className="text-sm text-blue-700 font-medium mb-1">
                    {job.employerId?.name || "Employer"}
                  </div>
                  <div className="text-xs text-gray-500 mb-1">
                    💰 {job.salary} SYP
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
                    className="w-full border border-gray-300 rounded-md py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition cursor-pointer"
                    onClick={() => handleViewDetails(job)}
                  >
                    View Details
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {visibleJobs.length > 8 && (
          <div className="flex justify-center">
            <button
              className="bg-blue-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-700 transition cursor-pointer"
              onClick={() => setShowAllJobs((prev) => !prev)}
            >
              {showAllJobs ? "Show Less" : "Show All"}
            </button>
          </div>
        )}
        <JobDetailsModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          job={selectedJob}
        />
      </section> */}
    </>
  );
};

export default CategorySection;
