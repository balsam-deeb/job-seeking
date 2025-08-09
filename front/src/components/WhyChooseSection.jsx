import React, { useRef, useEffect, useState } from "react";

const features = [
  {
    icon: (
      <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-500 text-3xl shadow-lg border-2 border-blue-200">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-9 h-9"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </span>
    ),
    title: "Flexible Hours",
    desc: "Work around your class schedule with flexible part-time opportunities",
  },
  {
    icon: (
      <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-500 text-3xl shadow-lg border-2 border-green-200">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-9 h-9"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 11c0-1.105.895-2 2-2s2 .895 2 2-.895 2-2 2-2-.895-2-2zm0 0V7m0 4v4m0 0a9 9 0 110-18 9 9 0 010 18z"
          />
        </svg>
      </span>
    ),
    title: "Verified Employers",
    desc: "All employers are verified to ensure safe and legitimate opportunities",
  },
  {
    icon: (
      <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 text-purple-500 text-3xl shadow-lg border-2 border-purple-200">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-9 h-9"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </span>
    ),
    title: "Career Growth",
    desc: "Build valuable experience and skills for your future career",
  },
  {
    icon: (
      <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 text-orange-500 text-3xl shadow-lg border-2 border-orange-200">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-9 h-9"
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
      </span>
    ),
    title: "Fair Pay",
    desc: "Competitive wages that help support your education and lifestyle",
  },
];

const WhyChooseSection = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-gray-50 py-16 px-4" ref={sectionRef}>
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Why Choose UpToYou?
        </h2>
        <p className="text-gray-500">
          We understand student needs and connect you with the right
          opportunities
        </p>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <div
            key={i}
            className={`flex flex-col items-center text-center transition-all duration-700 ease-out ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: visible ? `${i * 220}ms` : "0ms" }}
          >
            {f.icon}
            <div className="font-bold text-gray-900 mt-4 mb-2">{f.title}</div>
            <div className="text-gray-500 text-sm">{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseSection;
