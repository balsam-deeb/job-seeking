

// export default CreateJobOpportunity;
import React, { useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icon for leaflet in React
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
  shadowSize: [41, 41],
});

function LocationPicker({ value, onChange }) {
  // value: { coordinates: [lng, lat] }
  const defaultPosition = [31.9566, 35.9189]; // Amman, Jordan
  const position = value?.coordinates?.length === 2 ? [value.coordinates[1], value.coordinates[0]] : defaultPosition;

  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      onChange({ coordinates: [lng, lat] });
    },
  });

  return (
    <Marker position={position} icon={markerIcon} />
  );
}

const CreateJobOpportunity = ({ addJob, navigate }) => {
  const [jobForm, setJobForm] = useState({
    title: "",
    description: "",
    requirements: [""], // مصفوفة نصوص
    responsibilities: [""], // مصفوفة نصوص
    type: "Full-time",
    shift: "Day Shift",
    category: "care",
    location: "",
    date: new Date().toISOString().slice(0, 10),
    period: "",
    hours: "",
    salary: "",
  });

  const handleJobFormChange = (e) => {
    const { name, value } = e.target;
    setJobForm((prev) => ({ ...prev, [name]: value }));
  };

  // تحديث مسؤولية معينة
  const handleResponsibilityChange = (index, value) => {
    const newResponsibilities = [...jobForm.responsibilities];
    newResponsibilities[index] = value;
    setJobForm((prev) => ({ ...prev, responsibilities: newResponsibilities }));
  };

  // تحديث متطلب معين
  const handleRequirementChange = (index, value) => {
    const newRequirements = [...jobForm.requirements];
    newRequirements[index] = value;
    setJobForm((prev) => ({ ...prev, requirements: newRequirements }));
  };

  // إضافة مسؤولية جديدة
  const addResponsibility = () => {
    setJobForm((prev) => ({
      ...prev,
      responsibilities: [...prev.responsibilities, ""],
    }));
  };

  // إضافة متطلب جديد
  const addRequirement = () => {
    setJobForm((prev) => ({
      ...prev,
      requirements: [...prev.requirements, ""],
    }));
  };

  const handlePublishJob = async (e) => {
    e.preventDefault();

    const postData = {
      title: jobForm.title,
      description: jobForm.description,
      category: jobForm.category,
      workType: jobForm.type.toLowerCase(),
      shift: jobForm.shift.toLowerCase(),
      date: new Date(jobForm.date).toISOString(),
      salary: Number(jobForm.salary),
      location: {
        // ممكن تعدل الإحداثيات حسب الحاجة أو تضيف حقل لإدخالها
        coordinates: [35.9189, 31.9566],
      },
      requirement: jobForm.requirements.filter((r) => r.trim() !== ""),
      responsibility: jobForm.responsibilities.filter((r) => r.trim() !== ""),
      duration: jobForm.period,
    };

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:3333/api/jobs/",
        postData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Job created:", response.data);
      addJob(response.data);
      navigate("/employer-dashboard");
    } catch (error) {
      console.error(
        "Failed to create job:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <div className="mb-8 flex justify-center">
      <div className="w-full max-w-2xl">
        
        <div className="bg-[#14213d] rounded-xl shadow-lg p-8 border-2 border-[#ffd700] text-yellow-100">
        <h2 className="text-2xl font-bold text-[#ffd700] mb-4 text-center">
          Create New Job Opportunity
        </h2>
          <form onSubmit={handlePublishJob} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-yellow-200">
                Job Title
              </label>
              <input
                type="text"
                name="title"
                value={jobForm.title}
                onChange={handleJobFormChange}
                className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 placeholder-yellow-200 focus:ring-[#ffd700] focus:border-[#ffd700]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-yellow-200">
                Short Description
              </label>
              <textarea
                name="description"
                value={jobForm.description}
                onChange={handleJobFormChange}
                rows="3"
                className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 placeholder-yellow-200 focus:ring-[#ffd700] focus:border-[#ffd700]"
                required
              ></textarea>
            </div>

            {/* Responsibilities dynamic inputs */}
            <div>
              <label className="block text-sm font-semibold text-yellow-200">
                Responsibilities
              </label>
              {jobForm.responsibilities.map((resp, i) => (
                <input
                  key={i}
                  type="text"
                  value={resp}
                  onChange={(e) => handleResponsibilityChange(i, e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 placeholder-yellow-200 mb-2 focus:ring-[#ffd700] focus:border-[#ffd700]"
                  placeholder={`Responsibility #${i + 1}`}
                />
              ))}
              <button
                type="button"
                onClick={addResponsibility}
                className="text-[#ffd700] hover:underline mt-1 text-sm font-semibold"
              >
                + Add Responsibility
              </button>
            </div>

            {/* Requirements dynamic inputs */}
            <div>
              <label className="block text-sm font-semibold text-yellow-200">
                Requirements
              </label>
              {jobForm.requirements.map((req, i) => (
                <input
                  key={i}
                  type="text"
                  value={req}
                  onChange={(e) => handleRequirementChange(i, e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 placeholder-yellow-200 mb-2 focus:ring-[#ffd700] focus:border-[#ffd700]"
                  placeholder={`Requirement #${i + 1}`}
                />
              ))}
              <button
                type="button"
                onClick={addRequirement}
                className="text-[#ffd700] hover:underline mt-1 text-sm font-semibold"
              >
                + Add Requirement
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-yellow-200">
                  Work Type
                </label>
                <select
                  name="type"
                  value={jobForm.type}
                  onChange={handleJobFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 focus:ring-[#ffd700] focus:border-[#ffd700]"
                >
                  <option>Daily</option>
                  <option>Temporary</option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-yellow-200">
                  Shift
                </label>
                <select
                  name="shift"
                  value={jobForm.shift}
                  onChange={handleJobFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 focus:ring-[#ffd700] focus:border-[#ffd700]"
                >
                  <option>Full</option>
                  <option>Evening</option>
                  <option>Morning</option>
                  <option>Day Shift</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-yellow-200">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={jobForm.location?.address || ""}
                  onChange={handleJobFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 placeholder-yellow-200 focus:ring-[#ffd700] focus:border-[#ffd700]"
                  placeholder="Type address (optional)"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-yellow-200">
                  Category
                </label>
                <select
                  name="category"
                  value={jobForm.category}
                  onChange={handleJobFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 focus:ring-[#ffd700] focus:border-[#ffd700]"
                >
                  {[
                    "care",
                    "restaurant",
                    "shop",
                    "delivery",
                    "cleaning",
                    "babysitting",
                    "event_help",
                    "security",
                    "tutoring",
                    "construction",
                    "freelance",
                    "hair_beauty",
                    "elderly_care",
                    "gardening",
                    "moving",
                    "tech_support",
                    "cooking",
                    "photography",
                  ].map((cat) => (
                    <option key={cat} value={cat}>
                      {cat
                        .replace(/_/g, " ")
                        .replace(/\b\w/g, (l) => l.toUpperCase())}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Map full width below the grid */}
            <div className="mt-6 rounded-lg overflow-hidden border border-[#ffd700] w-full">
              <MapContainer
                center={jobForm.location?.coordinates?.length === 2 ? [jobForm.location.coordinates[1], jobForm.location.coordinates[0]] : [31.9566, 35.9189]}
                zoom={12}
                style={{ width: "100%", height: "260px" }}
                scrollWheelZoom={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <LocationPicker
                  value={jobForm.location}
                  onChange={(loc) => setJobForm((prev) => ({ ...prev, location: loc }))}
                />
              </MapContainer>
            </div>

            {/* Date and Period in one row */}
            <div className="grid grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-semibold text-yellow-200">
                  Period
                </label>
                <input
                  type="text"
                  name="period"
                  value={jobForm.period}
                  onChange={handleJobFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 placeholder-yellow-200 focus:ring-[#ffd700] focus:border-[#ffd700]"
                  placeholder="e.g., 3 months"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-yellow-200">
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={jobForm.date}
                  onChange={handleJobFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 focus:ring-[#ffd700] focus:border-[#ffd700]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-yellow-200">
                Expected Salary
              </label>
              <input
                type="text"
                name="salary"
                value={jobForm.salary}
                onChange={handleJobFormChange}
                className="mt-1 block w-full px-3 py-2 border border-[#ffd700] rounded-md shadow-sm bg-[#1a2238] text-yellow-100 placeholder-yellow-200 focus:ring-[#ffd700] focus:border-[#ffd700]"
                placeholder="Enter salary in $"
                required
              />
            </div>

            <button
              type="submit"
              className="bg-[#ffd700] text-[#14213d] px-6 py-2 rounded-md font-bold hover:bg-yellow-400 shadow transition mt-4 w-full"
            >
              Publish Job
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateJobOpportunity;
