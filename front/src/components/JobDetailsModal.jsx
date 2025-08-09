import React, { useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const JobDetailsModal = ({ open, onClose, job }) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  if (!open || !job) return null;
  // استخدم إحداثيات الخريطة من job.location.coordinates
  const [lng, lat] = job.location?.coordinates || [36.2765, 33.5056];
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${
    lng - 0.01
  }%2C${lat - 0.01}%2C${lng + 0.01}%2C${
    lat + 0.01
  }&layer=mapnik&marker=${lat}%2C${lng}`;

  const handleApply = async () => {
    try {
      setLoading(true);
      setMessage("");
      const token = localStorage.getItem("token"); // تأكد أن التوكن محفوظ هنا

      const response = await axios.post(
        `http://localhost:3333/api/jobs/${job._id}/apply`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("✅ Application submitted successfully!");
    } catch (error) {
      console.error(error.response?.data || error.message);
      if (error.response && error.response.status === 401) {
        setMessage(
          "❌ You must log in to apply for jobs. Please log in first."
        );
      } else {
        setMessage(
          error.response?.data?.message ||
            "❌ Failed to apply. Please try again later."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full flex flex-col md:flex-row overflow-hidden relative">
        {/* زر الإغلاق */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold"
        >
          &times;
        </button>

        {/* الجهة اليسار: المتطلبات والمسؤوليات */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto max-h-[90vh]">
          <div className="mb-6">
            <div className="font-semibold text-gray-800 mb-2">Requirements</div>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              {job.requirement?.map((req, i) => (
                <li key={i}>{req}</li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <div className="font-semibold text-gray-800 mb-2">
              Key Responsibilities
            </div>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              {job.responsibility?.map((res, i) => (
                <li key={i}>{res}</li>
              ))}
            </ul>
          </div>

          {/* QR Code */}
          <div className="bg-gray-50 rounded-xl p-4 mt-4">
            <div className="font-semibold text-gray-800 mb-2">
              Application QR Ticket
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="bg-white p-2 rounded-lg border border-gray-200 flex items-center justify-center">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=JobApplication"
                  alt="QR Code"
                  className="w-24 h-24"
                />
              </div>
              <div className="flex-1">
                <div className="text-xs text-gray-500 mb-1">
                  Scan this code to access your application or show it at the
                  interview.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* الجهة اليمنى: ملخص الوظيفة */}
        <div className="w-full md:w-80 bg-gray-50 p-6 flex flex-col border-t md:border-t-0 md:border-l border-gray-200">
          <div className="font-bold text-gray-900 mb-4">Job Summary</div>
          <div className="text-sm text-gray-700 mb-2">
            <span className="font-semibold">Company:</span>{" "}
            {job.employerId.name || "N/A"}
          </div>
          <div className="text-sm text-gray-700 mb-2">
            <span className="font-semibold">Location:</span>
          </div>
          <div className="mb-3 rounded-lg overflow-hidden border border-gray-200">
            {/* react-leaflet map */}
            <MapContainer
              center={[lat, lng]}
              zoom={13}
              style={{ width: "100%", height: "8rem" }}
              scrollWheelZoom={false}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[lat, lng]}>
                <Popup>{job.title || "Job Location"}</Popup>
              </Marker>
            </MapContainer>
          </div>
          <div className="text-sm text-gray-700 mb-2">
            <span className="font-semibold">Title:</span> {job.title || "N/A"}
          </div>
          <div className="text-sm text-gray-700 mb-2">
            <span className="font-semibold">Work Type:</span>{" "}
            {job.workType || "Per day"}
          </div>
          <div className="text-sm text-gray-700 mb-2">
            <span className="font-semibold">Shift:</span>{" "}
            {job.shift || "Morning"}
          </div>
          <div className="text-sm text-gray-700 mb-2">
            <span className="font-semibold">Start Date:</span>{" "}
            {job.date?.substring(0, 10)}
          </div>
          <div className="text-sm text-gray-700 mb-2">
            <span className="font-semibold">Duration:</span>{" "}
            {job.duration || "1 month"}
          </div>
          <div className="text-sm text-gray-700 mb-2">
            <span className="font-semibold">Salary:</span>{" "}
            {job.salary || "Unspecified"} SYP
          </div>
          <div className="text-sm text-gray-700 mb-2">
            <span className="font-semibold">Category:</span>{" "}
            {job.category || "General"}
          </div>

          {/* رسالة نجاح أو خطأ */}
          {message && (
            <div
              className={`text-sm mt-2 ${
                message.includes("success") ? "text-green-600" : "text-red-600"
              }`}
            >
              {message}
            </div>
          )}

          {/* زر التقديم */}
          <button
            onClick={handleApply}
            disabled={loading}
            className={`w-full mt-4 bg-blue-900 hover:bg-blue-950 text-white font-semibold py-2 rounded-md transition cursor-pointer ${
              loading ? "opacity-60 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Applying..." : "Apply Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsModal;
