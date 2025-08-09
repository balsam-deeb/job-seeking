import React, { useState, useRef } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import WhyChooseSection from "../components/WhyChooseSection";
import ServicesArcSection from "../components/ServicesArcSection";
import CategorySection from "../components/CategorySection";
import FeaturedJobsSection from "../components/FeaturedJobsSection";
import Footer from "../components/Footer";

const Home = () => {
  const [jobsFilterResults, setJobsFilterResults] = useState(null); // نتائج الفلترة
  const featuredRef = useRef(null);
  const [filterState, setFilterState] = useState({
    date: "",
    workType: "",
    shift: "",
  });

  const handleSearchResults = (results, filters) => {
    setJobsFilterResults(results);
    setFilterState(filters || { date: "", workType: "", shift: "" });
    setTimeout(() => {
      if (featuredRef.current) {
        featuredRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 200);
  };

  const handleSearch = async (filters) => {
    setFilterState(filters);
    // ... fetch jobs as before
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col pt-20">
      <Navbar />
      <main className="flex-1">
        <HeroSection onSearchResults={handleSearchResults} />
        <WhyChooseSection />
        {/* <ServicesArcSection /> */}
        <CategorySection />
        <div ref={featuredRef}>
          <FeaturedJobsSection
            filteredJobs={jobsFilterResults}
            onSearch={handleSearch}
            filterState={filterState}
          />
        </div>
      </main>
      <Footer />
      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg p-3 transition-all duration-200 focus:outline-none cursor-pointer"
        aria-label="Scroll to top"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 15l7-7 7 7"
          />
        </svg>
      </button>
    </div>
  );
};

export default Home;
