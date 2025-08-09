// import React from 'react';

// const services = [
//   {
//     icon: (
//       <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 17v2a2 2 0 002 2h14a2 2 0 002-2v-2" /><path d="M16 11V7a4 4 0 00-8 0v4" /><rect width="20" height="12" x="2" y="9" rx="2" /></svg>
//     ),
//     label: 'Job Applications',
//   },
//   {
//     icon: (
//       <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 1.343-3 3 0 1.306.835 2.417 2 2.83V17h2v-3.17c1.165-.413 2-1.524 2-2.83 0-1.657-1.343-3-3-3z" /><circle cx="12" cy="12" r="10" /></svg>
//     ),
//     label: 'Flexible Shifts',
//   },
//   {
//     icon: (
//       <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
//     ),
//     label: 'Verified Employers',
//   },
//   {
//     icon: (
//       <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 9V7a5 5 0 00-10 0v2" /><rect width="20" height="12" x="2" y="9" rx="2" /></svg>
//     ),
//     label: 'Secure Payments',
//   },
//   {
//     icon: (
//       <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 1.343-3 3 0 1.306.835 2.417 2 2.83V17h2v-3.17c1.165-.413 2-1.524 2-2.83 0-1.657-1.343-3-3-3z" /><circle cx="12" cy="12" r="10" /></svg>
//     ),
//     label: 'Career Advice',
//   },
// ];

// // Arc settings
// const ARC_RADIUS = 260; // px, bigger arc
// const ARC_CENTER_X = 400; // SVG center x
// const ARC_CENTER_Y = 320; // SVG center y (move arc down)
// const ARC_START_ANGLE = -120; // degrees
// const ARC_END_ANGLE = -60; // degrees

// function getArcPosition(idx, total) {
//   const angle = ARC_START_ANGLE + ((ARC_END_ANGLE - ARC_START_ANGLE) * idx) / (total - 1);
//   const rad = (angle * Math.PI) / 180;
//   const x = ARC_CENTER_X + ARC_RADIUS * Math.cos(rad);
//   const y = ARC_CENTER_Y + ARC_RADIUS * Math.sin(rad) - 24; // shift up to overlap arc
//   return { left: `${x}px`, top: `${y}px` };
// }

// const ServicesArcSection = () => (
//   <section className="relative bg-white py-24 px-4 overflow-hidden">
//     <div className="max-w-5xl mx-auto flex flex-col items-center">
//       <div className="relative w-full flex flex-col items-center" style={{ minHeight: 420 }}>
//         {/* Arc SVG */}
//         {/* <svg className="absolute left-1/2 -translate-x-1/2 top-8 z-0" width="800" height="400" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
//           <path d="M120 320 Q400 40 680 320" stroke="#eaf4fd" strokeWidth="12" fill="none" />
//         </svg> */}
//         {/* Service Icons on Arc (precise positions, above arc) */}
//         {/* {services.map((s, i) => {
//           const pos = getArcPosition(i, services.length);
//           return (
//             <div
//               key={i}
//               className="absolute flex flex-col items-center z-20"
//               style={{ left: pos.left, top: pos.top, transform: 'translate(-50%, -50%)' }}
//             >
//               <div className={`w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center border-4 ${i === 2 ? 'bg-blue-600 border-blue-600 text-white' : 'border-blue-100'}`}>{s.icon}</div>
//               <div className="mt-2 text-sm text-gray-700 font-semibold text-center w-24">{s.label}</div>
//             </div>
//           );
//         })} */}
//         {/* Center Service */}
//         {/* <div className="relative z-20 flex flex-col items-center mt-56">
//           <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center shadow-lg mb-4">
//             <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 17v2a2 2 0 002 2h14a2 2 0 002-2v-2" /><path d="M16 11V7a4 4 0 00-8 0v4" /><rect width="20" height="12" x="2" y="9" rx="2" /></svg>
//           </div>
//           <h3 className="text-2xl font-bold text-gray-900 mb-2">Find Your Next Job in Syria</h3>
//           <p className="text-gray-500 max-w-md text-center mb-4">Discover flexible jobs, trusted employers, and secure payments. SyriaJobs connects you with the best opportunities for your skills and ambitions.</p>
//           <button className="bg-gradient-to-r from-blue-500 to-blue-400 text-white px-6 py-2 rounded-full font-semibold shadow hover:from-blue-600 hover:to-blue-500 transition">Browse Jobs</button>
//         </div> */}
//         {/* More Services Callout */}
//         {/* <div className="absolute right-0 top-8 flex flex-col items-center">
//           <div className="bg-blue-100 rounded-full px-6 py-3 flex items-center gap-2 shadow">
//             <span className="text-blue-600 text-2xl font-bold">+</span>
//             <span className="font-semibold text-gray-700">More Services</span>
//           </div>
//         </div> */}
//       </div>
//     </div>
//   </section>
// );

// export default ServicesArcSection;

import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

const Surveys = () => {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openSurvey, setOpenSurvey] = useState(null);
  const [answers, setAnswers] = useState({});
  const [completedIds, setCompletedIds] = useState([]);

  const handleAnswerChange = (qIdx, value, type = "text") => {
    let finalValue = value;

    if (type === "number") {
      finalValue = Number(value);
    }

    setAnswers((prev) => ({ ...prev, [qIdx]: finalValue }));
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    // const token =
    //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4N2JjODZkNjFlYmViMzE4ZGVmYTVlNyIsImlhdCI6MTc1MzIzOTg0NSwiZXhwIjoxNzUzMzI2MjQ1fQ.gupmeNDalQWx5qkOshSaF6paegbC29RnwdqCA3r2hYQ";
    axios
      .get("http://localhost:3333/api/surveys/available", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        const fetchedSurveys = res.data.surveys;
        setSurveys(fetchedSurveys);
        setCompletedIds(
          fetchedSurveys.filter((s) => s.hasResponded).map((s) => s._id)
        );
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load surveys.");
        setLoading(false);
      });
  }, []);

  const handleOpenSurvey = (survey) => {
    setOpenSurvey(survey);
    setAnswers({});
  };

  const handleSurveySubmit = async (e) => {
    e.preventDefault();

    if (!openSurvey) return;
    const token = localStorage.getItem("token");

    // const token =
    //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4N2JjODZkNjFlYmViMzE4ZGVmYTVlNyIsImlhdCI6MTc1MzIzOTg0NSwiZXhwIjoxNzUzMzI2MjQ1fQ.gupmeNDalQWx5qkOshSaF6paegbC29RnwdqCA3r2hYQ";

    const payload = {
      answers: (openSurvey.questions || []).map((q, idx) => ({
        questionId: q._id,
        answer: answers[idx] || null,
      })),
    };

    try {
      await axios.post(
        `http://localhost:3333/api/surveys/${openSurvey._id}/respond`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCompletedIds((prev) => [...prev, openSurvey._id]);
      setOpenSurvey(null);
    } catch (error) {
      console.error(
        "Error submitting survey answers:",
        error.response || error
      );
      alert("Failed to submit survey answers. Please try again.");
    }
  };

  if (loading) return <p className="text-center mt-20">Loading surveys...</p>;
  if (error) return <p className="text-center mt-20 text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-blue-50 to-white pt-20 pb-10">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-10 mt-8 tracking-tight">
          Available Surveys
        </h2>

        {!openSurvey && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {surveys.filter((s) => !completedIds.includes(s._id)).length ===
              0 && (
              <p className="text-center col-span-3 text-gray-500">
                No available surveys to take.
              </p>
            )}

            {surveys
              .filter((s) => !completedIds.includes(s._id))
              .map((survey) => (
                <div
                  key={survey._id}
                  className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-lg transition flex flex-col gap-3"
                >
                  <div className="font-bold text-lg text-gray-900 mb-1">
                    {survey.title}
                  </div>
                  <div className="text-sm text-blue-800 font-medium mb-1">
                    {survey.employer?.name || "Unknown"}
                  </div>
                  <div className="text-gray-700 text-sm mb-2">
                    {survey.description}
                  </div>
                  <div className="flex items-center gap-4 mb-1">
                    <div className="text-green-700 text-sm font-semibold">
                      Reward: ${survey.price ? survey.price.toFixed(2) : "0.00"}
                    </div>
                    <div className="text-gray-500 text-sm">
                      Duration: {survey.fillDuration || 0} minutes
                    </div>
                  </div>
                  <button
                    onClick={() => handleOpenSurvey(survey)}
                    className="cursor-pointer w-full bg-yellow-400 text-blue-950 rounded-md py-2 px-6 text-sm font-semibold shadow hover:bg-yellow-500 transition-all duration-200 mx-auto"
                  >
                    Take Survey
                  </button>
                </div>
              ))}
          </div>
        )}

        {openSurvey && (
          <form
            onSubmit={handleSurveySubmit}
            className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow space-y-6 border border-gray-200"
          >
            <h3 className="text-2xl font-bold text-blue-900 mb-4">
              {openSurvey.title}
            </h3>
            {(openSurvey.questions || [])
              .sort((a, b) => a.order - b.order)
              .map((q, idx) => (
                <div key={q._id || idx} className="flex flex-col gap-2">
                  <label className="font-medium text-gray-800">
                    {q.question}
                    {q.required && <span className="text-red-500">*</span>}
                  </label>

                  {q.type === "text" && (
                    <input
                      type="text"
                      className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-yellow-300"
                      value={answers[idx] || ""}
                      onChange={(e) =>
                        handleAnswerChange(idx, e.target.value, "text")
                      }
                      required={q.required}
                    />
                  )}
                  {q.type === "number" && (
                    <input
                      type="number"
                      className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-yellow-300"
                      value={answers[idx] || ""}
                      onChange={(e) =>
                        handleAnswerChange(idx, e.target.value, "number")
                      }
                      required={q.required}
                    />
                  )}
                  {q.type === "radio" &&
                    q.options.map((opt, i) => (
                      <label key={i} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`question-${idx}`}
                          value={opt}
                          checked={answers[idx] === opt}
                          onChange={() => handleAnswerChange(idx, opt, "radio")}
                          required={q.required}
                        />
                        {opt}
                      </label>
                    ))}
                  {q.type === "checkbox" &&
                    q.options.map((opt, i) => (
                      <label key={i} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          value={opt}
                          checked={
                            Array.isArray(answers[idx]) &&
                            answers[idx].includes(opt)
                          }
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setAnswers((prev) => {
                              const current = Array.isArray(prev[idx])
                                ? prev[idx]
                                : [];
                              if (checked)
                                return { ...prev, [idx]: [...current, opt] };
                              else
                                return {
                                  ...prev,
                                  [idx]: current.filter((v) => v !== opt),
                                };
                            });
                          }}
                        />
                        {opt}
                      </label>
                    ))}
                </div>
              ))}
            <div className="flex gap-4 justify-end">
              <button
                type="button"
                onClick={() => setOpenSurvey(null)}
                className="px-4 py-2 border rounded border-gray-300 bg-gray-50 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-yellow-400 text-blue-950 px-6 py-2 rounded-md font-semibold shadow hover:bg-yellow-500 transition-all"
              >
                Submit
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Surveys;
