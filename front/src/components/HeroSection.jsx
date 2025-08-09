import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
// import womanImg from "../assets/hero-woman.png";

const HeroSection = ({ onSearchResults }) => {
  const [date, setDate] = useState("");
  const [workType, setWorkType] = useState("");
  const [shift, setShift] = useState("");
  const [jobs, setJobs] = useState([]); // لتخزين النتائج لاحقًا

  // Dynamic headline/subtitle
  const phrases = [
    {
      headline: (
        <>
          Discover <span className="text-yellow-400">flexible jobs</span> near
          you
        </>
      ),
      subtitle: "Find part-time, daily, and freelance work opportunities.",
    },
    {
      headline: (
        <>
          Your next <span className="text-yellow-400">career move</span> starts
          here
        </>
      ),
      subtitle:
        "Explore thousands of jobs in restaurants, shops, delivery, and more.",
    },
    {
      headline: (
        <>
          <span className="text-yellow-400">Work your way</span> with UpToYou
        </>
      ),
      subtitle: "Choose jobs that fit your schedule and skills.",
    },
    {
      headline: (
        <>
          Connect with <span className="text-yellow-400">employers</span>{" "}
          instantly
        </>
      ),
      subtitle: "Apply easily and get hired for short-term or long-term roles.",
    },
    {
      headline: (
        <>
          <span className="text-yellow-400">Empowering</span> your work journey
        </>
      ),
      subtitle: "Start building your future with flexible job options.",
    },
  ];
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [fade, setFade] = useState(true);
  const [fadeIn, setFadeIn] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const timeout = setTimeout(() => setFade(false), 3700);
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setPhraseIdx((prev) => (prev + 1) % phrases.length);
        setFade(true);
      }, 400);
    }, 4200);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFadeIn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  // Images for each phrase (Unsplash, relevant to jobs/freelance/career)
  const images = [
    // Flexible jobs
    "https://images.unsplash.com/photo-1489514354504-1653aa90e34e?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", //
    // Career move
    "https://plus.unsplash.com/premium_photo-1663932464823-1e85942a1115?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // business meeting
    // Work your way
    "https://plus.unsplash.com/premium_photo-1661592665153-3bd626b5e53c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // freelancer at laptop
    // Connect with employers
    "https://plus.unsplash.com/premium_photo-1661346003899-e32af65559f2?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // handshake
    // Empowering journey
    "https://plus.unsplash.com/premium_photo-1714229505201-072ef1c6edcd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // person on mountain
  ];

  // Card colors: blue dark, blue light, gold
  const cardColors = [
    "#0a2942", // dark blue
    "#2176c1", // light blue
    "#f7e9b6", // gold
  ];
  // For each phraseIdx, pick two different colors, cycling through all pairs
  const color1 = cardColors[phraseIdx % cardColors.length];
  const color2 = cardColors[(phraseIdx + 1) % cardColors.length];

  const handleSearch = async () => {
    try {
      const queryParams = new URLSearchParams();

      if (date) queryParams.append("date", date);
      if (workType) queryParams.append("workType", workType);
      if (shift) queryParams.append("shift", shift);

      const response = await axios.get(
        `http://localhost:3333/api/jobs?${queryParams.toString()}`,
        {
          headers: {
            // Authorization: `Bearer ${token}` إذا لزم الأمر
          },
        }
      );

      if (response.data.success) {
        setJobs(response.data.data);
        if (onSearchResults)
          onSearchResults(response.data.data, { date, workType, shift });
        console.log("Jobs:", response.data.data);
      } else {
        console.error("Error:", response.data.message);
        if (onSearchResults) onSearchResults([], { date, workType, shift });
      }
    } catch (err) {
      console.error("Error fetching jobs:", err);
      if (onSearchResults) onSearchResults([], { date, workType, shift });
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`bg-gradient-to-br from-[#eaf4fd] via-[#dbeafe] to-[#f8fafc] pt-20 pb-8 px-4 md:px-0 min-h-[520px] flex items-center transition-opacity duration-1000 ${
        fadeIn ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left Side */}
        <div className="flex-1 flex flex-col justify-center">
          <h1
            className={`text-4xl md:text-5xl font-extrabold text-blue-950 mb-4 leading-tight transition-opacity duration-400 ${
              fade ? "opacity-100" : "opacity-0"
            }`}
            style={{ minHeight: 90 }}
          >
            {phrases[phraseIdx].headline}
          </h1>
          <p
            className={`text-gray-500 mb-8 transition-opacity duration-400 ${
              fade ? "opacity-100" : "opacity-0"
            }`}
            style={{ minHeight: 28 }}
          >
            {phrases[phraseIdx].subtitle}
          </p>

          {/* Filters */}
          <div className="flex items-center w-full max-w-xl mb-6 rounded-full bg-white shadow-md overflow-hidden gap-2 px-2 py-2">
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
              onClick={handleSearch}
              className="bg-blue-900 hover:bg-blue-950 transition text-white px-6 py-2 rounded-full font-semibold ml-2 shadow cursor-pointer"
            >
              Search
            </button>
          </div>

          {/* Temporary results preview */}
          {/* <div className="text-sm text-gray-700 mb-4">
            {jobs.length > 0 && <p>Found {jobs.length} job(s)</p>}
            {jobs.map((job) => (
              <div key={job._id} className="bg-white p-3 rounded shadow mb-2">
                <h4 className="font-bold">{job.title}</h4>
                <p className="text-gray-500">{job.description}</p>
                <p className="text-xs text-gray-400">
                  Date: {new Date(job.date).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div> */}
        </div>

        {/* Right Side - Card stack with image and stats */}
        <div className="flex-1 flex flex-col items-center justify-center relative min-h-[420px]">
          <div className="relative w-[360px] h-[440px]">
            <div
              className="absolute left-0 bottom-0 w-[360px] h-[440px] rounded-3xl -rotate-12 z-0"
              style={{ background: color1 }}
            />
            <div
              className="absolute left-0 bottom-0 w-[360px] h-[440px] rounded-3xl rotate-6 z-10"
              style={{ background: color2 }}
            />
            <div className="absolute left-0 bottom-0 w-[360px] h-[440px] bg-white rounded-3xl shadow-lg z-20 flex flex-col items-center justify-end overflow-hidden transition-all duration-500">
              <img
                key={phraseIdx}
                src={images[phraseIdx]}
                alt="Hero visual"
                className="w-full h-full object-cover rounded-3xl transition-opacity duration-500"
                style={{ opacity: fade ? 1 : 0.5 }}
              />
            </div>

            {/* Floating stats card */}
            <div className="absolute -right-32 top-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-lg px-6 py-4 text-gray-800 text-base font-semibold flex flex-col gap-2 min-w-[200px] z-30">
              <div>
                <span className="text-2xl font-bold text-gray-900">500</span>{" "}
                <span className="text-gray-500 font-normal text-sm">
                  seekers
                </span>
                <br />
                <span className="text-xs text-gray-400">
                  looking for a job
                </span>
              </div>
              <div>
                <span className="text-2xl font-bold text-gray-900">77</span>{" "}
                <span className="text-gray-500 font-normal text-sm">
                  employers
                </span>
                <br />
                <span className="text-xs text-gray-400">
                  looking for creative people
                </span>
              </div>
              <div>
                <span className="text-2xl font-bold text-gray-900">1100</span>{" "}
                <span className="text-gray-500 font-normal text-sm">
                  job
                </span>
                <br />
                <span className="text-xs text-gray-400">
                  need creative people
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
