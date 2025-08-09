// import React, { useState } from 'react';

// const JobPostCard = ({ job, onView, applicantStatuses }) => {
//   const [viewModal, setViewModal] = useState({
//     open: false,
//     job: null,
//     index: null,
//   });

//   return (
//     <div className="bg-white rounded-xl shadow p-4 flex flex-col gap-2">
//       <div className="font-semibold text-gray-700 mb-1">{job.title}</div>
//       <div className="text-sm text-gray-500 mb-1">{job.salary} syp</div>
//       <div className="flex gap-2 text-xs text-gray-400 mb-2">
//         {/* <span>{job.type}</span> */}
//         <span>{job.workType || "N/A"}</span>
//         <span>•</span>
//         <span>{job.duration}</span>
//         <span>•</span>
//         <span>{job.applicants?.length || 0} Applications</span>
//       </div>
//       {/* Applicant statuses if provided */}
//       {Array.isArray(applicantStatuses) && applicantStatuses.length > 0 && (
//         <div className="flex flex-col gap-1 mt-1">
//           {applicantStatuses.map((status, idx) => (
//             <div key={idx} className="text-xs font-semibold">
//               status:
//               {status.status === "completed" && status.rating ? (
//                 <span className="ml-2 text-yellow-600">
//                   Completed ({status.rating} ⭐)
//                 </span>
//               ) : status.status === "accepted" ? (
//                 <span className="ml-2 text-green-600">Accepted</span>
//               ) : status.status === "rejected" ? (
//                 <span className="ml-2 text-red-600">Rejected</span>
//               ) : (
//                 <span className="ml-2 text-gray-500">Pending</span>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//       <div className="flex justify-end gap-2 mt-2">
//         <button
//           className="px-3 py-1 rounded-lg text-xs font-semibold bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
//           onClick={onView}
//         >
//           View
//         </button>
//       </div>
//       {viewModal.open && viewModal.job && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//           <div className="bg-white rounded-xl shadow-lg p-6 w-[400px] relative">
//             <h2 className="text-xl font-bold text-gray-800 mb-2">
//               {viewModal.job.title}
//             </h2>
//             <p className="text-sm text-gray-600 mb-2">
//               {viewModal.job.description}
//             </p>
//             <p className="text-sm text-gray-500 mb-2">
//               Salary: {viewModal.job.salary} SYP
//             </p>
//             <p className="text-sm text-gray-500 mb-2">
//               Duration: {viewModal.job.duration}
//             </p>
//             <p className="text-sm text-gray-500 mb-2">
//               Applicants: {viewModal.job.applicants?.length || 0}
//             </p>
//             <button
//               className="absolute top-2 right-2 text-gray-500 hover:text-red-600 text-lg"
//               onClick={() =>
//                 setViewModal({ open: false, job: null, index: null })
//               }
//             >
//               ✕
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default JobPostCard; 

import React from "react";

const JobPostCard = ({ job, onView, applicantStatuses }) => {
  return (
    <div className="bg-[#14213d] rounded-xl shadow-lg p-5 flex flex-col gap-2 border-2 border-[#ffd700] text-yellow-100 hover:shadow-2xl transition-all duration-200">
      <div className="font-semibold text-yellow-300 mb-1 text-lg">{job.title}</div>
      <div className="text-sm text-yellow-200 mb-1">{job.salary} syp</div>
      <div className="flex gap-2 text-xs text-yellow-200 mb-2">
        <span>{job.workType || "N/A"}</span>
        <span>•</span>
        <span>{job.duration}</span>
        <span>•</span>
        <span>{job.applicants?.length || 0} Applications</span>
      </div>

      {Array.isArray(job.applicants) && job.applicants.length > 0 && (
        <div className="flex flex-col gap-1 mt-1">
          {job.applicants.map((status, idx) => (
            <div key={idx} className="text-xs font-semibold">
              status:
              {status.status === "completed" ? (
                <span className="ml-2 text-yellow-400">
                  Completed {status.rating ? `(${status.rating} ⭐)` : ""}
                </span>
              ) : status.status === "accepted" ? (
                <span className="ml-2 text-green-400">Accepted</span>
              ) : status.status === "rejected" ? (
                <span className="ml-2 text-red-400">Rejected</span>
              ) : (
                <span className="ml-2 text-yellow-200">Pending</span>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-end gap-2 mt-2">
        <button
          className="px-4 py-1.5 rounded-lg text-xs font-bold bg-yellow-300 text-[#14213d] hover:bg-yellow-400 shadow transition"
          onClick={onView}
        >
          View
        </button>
      </div>
    </div>
  );
};

export default JobPostCard;
