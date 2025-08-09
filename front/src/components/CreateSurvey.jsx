import React, { useState } from "react";
import axios from "axios";

const CreateSurvey = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [targetSeekers, setTargetSeekers] = useState([]);
  const [survey, setSurvey] = useState([
    {
      question: "",
      answerType: "multiple",
      options: [""],
      range: { min: "", max: "" },
    },
  ]);
  const [price, setPrice] = useState("");
  const [fillDuration, setFillDuration] = useState("");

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

  const handleSurveySubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token"); // أو أي طريقة تجيب فيها التوكن

      const formattedQuestions = survey.map((q, idx) => {
        let type;
        switch (q.answerType) {
          case "multiple":
            type = "checkbox";
            break;
          case "radio":
            type = "radio";
            break;
          case "range":
            type = "number";
            break;
          default:
            type = "text";
        }

        return {
          question: q.question,
          type,
          options:
            type === "radio" || type === "checkbox"
              ? q.options.filter((opt) => opt.trim() !== "")
              : [],
          order: idx,
        };
      });

      const payload = {
        title,
        description,
        expiresAt,
        targetSeekers,
        questions: formattedQuestions,
        price: Number(price),
        fillDuration: Number(fillDuration),
      };

      const res = await axios.post(
        "http://localhost:3333/api/surveys/create",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Survey created successfully!");
      console.log(res.data);

      // إعادة تعيين النموذج
      setTitle("");
      setDescription("");
      setExpiresAt("");
      setTargetSeekers([]);
      setSurvey([
        {
          question: "",
          answerType: "multiple",
          options: [""],
          range: { min: "", max: "" },
        },
      ]);
      setPrice("");
      setFillDuration("");
    } catch (error) {
      console.error("Error creating survey:", error);
      alert(error.response?.data?.message || "Failed to create survey.");
    }
  };

  return (
    <div className="mb-8 flex justify-center">
      <div className="w-full max-w-2xl">
        <div className="bg-[#14213d] rounded-xl shadow-lg p-8 border-2 border-[#ffd700] text-yellow-100">
          <h2 className="text-2xl font-bold text-[#ffd700] mb-4 text-center">
            Create New Survey
          </h2>
          <form onSubmit={handleSurveySubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-semibold text-yellow-200">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 placeholder-yellow-200 focus:ring-[#ffd700] focus:border-[#ffd700]"
              />
            </div>
            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-yellow-200">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 placeholder-yellow-200 focus:ring-[#ffd700] focus:border-[#ffd700]"
              />
            </div>
            {/* Expiry Date */}
            <div>
              <label className="block text-sm font-semibold text-yellow-200">
                Expires At
              </label>
              <input
                type="date"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 focus:ring-[#ffd700] focus:border-[#ffd700]"
              />
            </div>
            {/* Target Seekers */}
            <div>
              <label className="block text-sm font-semibold text-yellow-200">
                Target Job Categories (comma separated)
              </label>
              <input
                type="text"
                placeholder="e.g., IT, Sales"
                value={targetSeekers.join(", ")}
                onChange={(e) =>
                  setTargetSeekers(
                    e.target.value.split(",").map((s) => s.trim())
                  )
                }
                className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 placeholder-yellow-200 focus:ring-[#ffd700] focus:border-[#ffd700]"
              />
            </div>
            {/* Fill Duration */}
            <div>
              <label className="block text-sm font-semibold text-yellow-200">
                Fill Duration (minutes)
              </label>
              <input
                type="number"
                value={fillDuration}
                onChange={(e) => setFillDuration(e.target.value)}
                required
                className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 focus:ring-[#ffd700] focus:border-[#ffd700]"
                min={1}
              />
            </div>
            {/* Price */}
            <div>
              <label className="block text-sm font-semibold text-yellow-200">
                Price (reward per survey)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 focus:ring-[#ffd700] focus:border-[#ffd700]"
                min={0}
              />
            </div>
            {/* Questions */}
            {survey.map((q, idx) => (
              <div key={idx} className="border-b border-[#ffd700]/30 pb-6 mb-6">
                <div className="mb-3">
                  <label className="block text-sm font-semibold text-yellow-200">
                    Question {idx + 1}
                  </label>
                  <input
                    type="text"
                    value={q.question}
                    onChange={(e) =>
                      handleSurveyQuestionChange(
                        idx,
                        "question",
                        e.target.value
                      )
                    }
                    className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 focus:ring-[#ffd700] focus:border-[#ffd700]"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="block text-sm font-semibold text-yellow-200">
                    Answer Type
                  </label>
                  <select
                    value={q.answerType}
                    onChange={(e) =>
                      handleSurveyTypeChange(idx, e.target.value)
                    }
                    className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 focus:ring-[#ffd700] focus:border-[#ffd700]"
                  >
                    <option value="multiple">Multiple Choice</option>
                    <option value="radio">Radio (One Choice)</option>
                    <option value="text">Text Input</option>
                    <option value="range">Range</option>
                  </select>
                </div>
                {(q.answerType === "multiple" || q.answerType === "radio") && (
                  <div className="mb-3">
                    <label className="block text-sm font-semibold text-yellow-200">
                      Options
                    </label>
                    {q.options.map((opt, optIdx) => (
                      <div
                        key={optIdx}
                        className="flex items-center gap-2 mb-2"
                      >
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) =>
                            handleSurveyOptionChange(
                              idx,
                              optIdx,
                              e.target.value
                            )
                          }
                          className="block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 focus:ring-[#ffd700] focus:border-[#ffd700]"
                          required
                        />
                        <button
                          type="button"
                          className="bg-yellow-300 text-[#14213d] px-2 py-1 rounded hover:bg-yellow-400 font-bold"
                          onClick={() => addSurveyOption(idx)}
                        >
                          +
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                {q.answerType === "text" && (
                  <div className="mb-3">
                    <label className="block text-sm font-semibold text-yellow-200">
                      Text Answer (user will fill this)
                    </label>
                    <input
                      type="text"
                      disabled
                      placeholder="User will fill this field"
                      className="block w-full px-3 py-2 border border-gray-200 rounded-md shadow-sm bg-gray-100 text-yellow-200"
                    />
                  </div>
                )}
                {q.answerType === "range" && (
                  <div className="mb-3 flex gap-4">
                    <div className="flex-1">
                      <label className="block text-sm font-semibold text-yellow-200">
                        Min Value
                      </label>
                      <input
                        type="number"
                        value={q.range.min}
                        onChange={(e) =>
                          handleSurveyRangeChange(idx, "min", e.target.value)
                        }
                        className="block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 focus:ring-[#ffd700] focus:border-[#ffd700]"
                        required
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-sm font-semibold text-yellow-200">
                        Max Value
                      </label>
                      <input
                        type="number"
                        value={q.range.max}
                        onChange={(e) =>
                          handleSurveyRangeChange(idx, "max", e.target.value)
                        }
                        className="block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 focus:ring-[#ffd700] focus:border-[#ffd700]"
                        required
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div className="flex gap-4">
              <button
                type="button"
                className="bg-yellow-300 text-[#14213d] px-4 py-2 rounded-md font-bold hover:bg-yellow-400 transition"
                onClick={addSurveyQuestion}
              >
                + Add Question
              </button>
              <button
                type="submit"
                className="bg-[#1a2238] border border-[#ffd700] text-yellow-100 px-6 py-2 rounded-md font-bold hover:bg-yellow-400 hover:text-[#14213d] transition"
              >
                Submit Survey
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateSurvey;
