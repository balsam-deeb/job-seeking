import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Fix default marker icon issue with Leaflet in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const DEFAULT_PROFILE = {
  name: 'Natashia Khaleira',
  categorys: 'User Experience Design',
  phone: '(+62) 812 3456-7890',
  email: 'natashiakhaleira@gmail.com',
  profileImage: 'https://randomuser.me/api/portraits/women/44.jpg',
  location: { lat: -6.914744, lng: 107.60981 }, // Bandung, Indonesia as default
};

const MOCK_APPLIED_JOBS = [
  {
    id: 1,
    title: 'Senior UX Designer',
    company: 'Creative Studio',
    status: 'pending',
    appliedDate: '2024-05-01',
    rating: 4,
  },
  {
    id: 2,
    title: 'UI Designer',
    company: 'BrightApps',
    status: 'accepted',
    appliedDate: '2024-04-15',
  },
  {
    id: 3,
    title: 'Product Designer',
    company: 'TechVision',
    status: 'rejected',
    appliedDate: '2024-03-20',
  },
  {
    id: 4,
    title: 'Web Designer',
    company: 'Webify',
    status: 'completed',
    appliedDate: '2024-02-10',
  },
  // Add more jobs as needed
];

const Profile = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [form, setForm] = useState(DEFAULT_PROFILE);
  const [profilePicFile, setProfilePicFile] = useState(null);
  const [success, setSuccess] = useState(false);

  // Applied jobs and filter state
  const [appliedJobs] = useState(MOCK_APPLIED_JOBS);
  const [jobStatusFilter, setJobStatusFilter] = useState('all');

  // Modal state and handlers
  const [selectedJob, setSelectedJob] = useState(null);

  const handleJobClick = (job) => {
    setSelectedJob(job);
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
  };

  // Handle input changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  // Handle profile picture change
  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePicFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm((prev) => ({ ...prev, profileImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle save
  const handleSave = (e) => {
    e.preventDefault();
    setProfile(form);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  // Download profile info as JSON
  const handleDownload = () => {
    const data = {
      ...profile,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'profile-info.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Filtered jobs
  const filteredJobs = jobStatusFilter === 'all'
    ? appliedJobs
    : appliedJobs.filter(job => job.status === jobStatusFilter);

  // Map click handler component
  function LocationMarker({ value, onChange }) {
    useMapEvents({
      click(e) {
        onChange(e.latlng);
      },
    });
    return value ? <Marker position={value} /> : null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 relative bg-gradient-to-br from-white-950 via-white-900 to-white-100 pt-24 pb-10 overflow-hidden">
        {/* Blurred Glow Shapes */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-uble-900 rounded-full filter blur-4xl opacity-20 -z-10"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-100 rounded-full filter blur-4xl opacity-20 -z-10"></div>
        <div className="absolute top-1/2 left-1/2 w-[28rem] h-[28rem] bg-blue-900 rounded-full filter blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2 -z-10"></div>
        <div className="absolute inset-0 bg-gray-50 pointer-events-none -z-10"></div>
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none -z-10"
          style={{ animation: 'texture-move 7s ease-in-out infinite' }}
          width="100%" height="100%" fill="none"
        >
          <defs>
            <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#f7e9b6" opacity="0.12" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
        <div className="max-w-4xl mx-auto bg-white/80 rounded-2xl shadow-2xl border border-yellow-100/60 backdrop-blur-md p-8 mt-20">
          <div className="flex items-center gap-6 mb-8">
            <div className="relative group">
              <img
                src={profile.profileImage}
                alt="Profile"
                className="w-24 h-24 rounded-full border-4 border-yellow-400 shadow-lg object-cover transition-transform duration-300 group-hover:scale-105 group-hover:shadow-2xl ring-4 ring-yellow-100/60"
              />
              <div className="absolute bottom-0 right-0 bg-yellow-400 text-blue-950 rounded-full p-1 shadow-md text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Edit
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-blue-950">{profile.name}</h2>
              {/* Category Badges */}
              <div className="flex flex-wrap gap-2 mt-1 mb-1">
                {(Array.isArray(profile.categorys) ? profile.categorys : String(profile.categorys).split(',')).map((cat, idx) => (
                  <span key={idx} className="bg-gray-100 text-blue-900 px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                    {cat.trim()}
                  </span>
                ))}
              </div>
              {/* User Points Progress */}
              <div className="mt-3 flex flex-col gap-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-yellow-500 text-lg font-bold flex items-center">
                    <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"/></svg>
                    Points: <span className="ml-1">1200</span>
                  </span>
                </div>
                <div className="w-full bg-yellow-100 rounded-full h-3 overflow-hidden">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-3 rounded-full transition-all duration-500" style={{ width: '60%' }}></div>
                </div>
              </div>
              <div className="mt-3 flex flex-col gap-1">
                <div className="text-blue-900 text-sm"><span className="font-semibold text-blue-950">Phone Number:</span> <span className="text-blue-950">{profile.phone}</span></div>
                <div className="text-blue-900 text-sm"><span className="font-semibold text-blue-950">Email:</span> <span className="text-blue-950">{profile.email}</span></div>
              </div>
            </div>
          </div>
          <div className="flex gap-4 mb-8 justify-between items-center">
            <div className="flex gap-2">
              {['Overview', 'Personal Info', 'Settings'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors duration-200 focus:outline-none cursor-pointer relative
                    ${activeTab === tab
                      ? 'bg-yellow-400 text-blue-950 shadow-md after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1/2 after:h-1 after:rounded-full'
                      : 'bg-blue-50 text-blue-900 hover:bg-yellow-100 hover:text-blue-950'
                    }`
                  }
                >
                  {tab}
                </button>
              ))}
            </div>
            <button
              className="bg-gradient-to-r from-yellow-400 to-yellow-200 text-blue-950 px-4 py-2 rounded-lg font-bold shadow hover:scale-105 hover:shadow-lg transition-all duration-200 cursor-pointer"
              onClick={handleDownload}
              type="button"
            >
              Download Info
            </button>
          </div>
          {/* Tab Content */}
          {activeTab === 'Overview' && (
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 text-yellow-600">Applied Jobs</h3>
              <div className="flex gap-2 mb-4">
                {['all', 'pending', 'accepted', 'rejected', 'completed'].map(status => (
                  <button
                    key={status}
                    onClick={() => setJobStatusFilter(status)}
                    className={`px-3 py-1 rounded-full font-semibold text-sm transition-colors duration-200 focus:outline-none cursor-pointer ${
                      jobStatusFilter === status
                        ? 'bg-yellow-400 text-blue-950'
                        : 'bg-blue-50 text-blue-900 hover:bg-yellow-100 hover:text-blue-950'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
              {filteredJobs.length === 0 ? (
                <div className="text-blue-900">No jobs found for this filter.</div>
              ) : (
                <ul className="space-y-4">
                  {filteredJobs.map(job => (
                    <li
                      key={job.id}
                      className="bg-blue-50 rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between cursor-pointer hover:shadow-lg hover:bg-yellow-50 transition"
                      onClick={() => handleJobClick(job)}
                    >
                      <div>
                        <div className="font-bold text-blue-950">{job.title}</div>
                        <div className="text-blue-900 text-sm">{job.company}</div>
                        <div className="text-blue-800 text-xs">Applied: {job.appliedDate}</div>
                      </div>
                      <div className={`mt-2 md:mt-0 px-3 py-1 rounded-full text-xs font-bold
                        ${
                          job.status === 'pending'
                            ? 'bg-yellow-500/20 text-yellow-600'
                            : job.status === 'accepted'
                            ? 'bg-green-500/20 text-green-600'
                            : job.status === 'rejected'
                            ? 'bg-red-500/20 text-red-600'
                            : 'bg-blue-500/20 text-blue-600'
                        }
                      `}>
                        {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {activeTab === 'Personal Info' && (
            <div className="bg-blue-50 rounded-xl p-6 text-blue-900 mb-8">
              <h3 className="text-xl font-bold mb-4 text-yellow-600">Personal & Academic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="mb-2"><span className="font-semibold text-blue-950">Full Name:</span> {profile.name}</div>
                  <div className="mb-2"><span className="font-semibold text-blue-950">Date of Birth:</span> March 15, 1992</div>
                  <div className="mb-2"><span className="font-semibold text-blue-950">Nationality:</span> Indonesian</div>
                  <div className="mb-2"><span className="font-semibold text-blue-950">Phone Number:</span> {profile.phone}</div>
                  <div className="mb-2"><span className="font-semibold text-blue-950">Email:</span> {profile.email}</div>
                </div>
                <div>
                  <div className="mb-2"><span className="font-semibold text-blue-950">University Major:</span> {profile.major}</div>
                  <div className="mb-2"><span className="font-semibold text-blue-950">Graduation GPA:</span> {profile.gpa}</div>
                  <div className="mb-2"><span className="font-semibold text-blue-950">Graduation Year:</span> 2014</div>
                  <div className="mb-2"><span className="font-semibold text-blue-950">University:</span> Bandung Institute of Technology</div>
                  <div className="mb-2"><span className="font-semibold text-blue-950">Languages:</span> English, Indonesian, Arabic</div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'Experience' && (
            <div className="bg-blue-50 rounded-xl p-6 text-blue-900 mb-8">
              <h3 className="text-xl font-bold mb-4 text-yellow-600">Work Experience</h3>
              <div className="space-y-6">
                <div className="border-l-4 border-yellow-400 pl-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-blue-950">Lead UX Designer</span>
                    <span className="text-blue-800 text-sm">2020 - Present</span>
                  </div>
                  <div className="text-blue-900 text-sm mb-1">Creative Studio, Jakarta</div>
                  <div className="text-blue-800 text-sm">Leading a team of 8 designers to deliver user-centered digital products for fintech and e-commerce clients. Improved user satisfaction by 30% through iterative design and testing.</div>
                </div>
                <div className="border-l-4 border-yellow-400 pl-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-blue-950">UX Designer</span>
                    <span className="text-blue-800 text-sm">2016 - 2020</span>
                  </div>
                  <div className="text-blue-900 text-sm mb-1">BrightApps, Bandung</div>
                  <div className="text-blue-800 text-sm">Designed mobile and web applications for startups and SMEs. Collaborated with developers and product managers to launch 12+ successful projects.</div>
                </div>
                <div className="border-l-4 border-yellow-400 pl-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-blue-950">UI/UX Intern</span>
                    <span className="text-blue-800 text-sm">2014 - 2016</span>
                  </div>
                  <div className="text-blue-900 text-sm mb-1">TechVision, Bandung</div>
                  <div className="text-blue-800 text-sm">Assisted in user research, wireframing, and prototyping for SaaS products. Gained hands-on experience in agile design processes.</div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'Settings' && (
            <div className="bg-blue-50 rounded-xl p-6 text-blue-900 mb-8 max-w-2xl mx-auto">
              <h3 className="text-xl font-bold mb-4 text-yellow-600">Settings</h3>
              <form className="space-y-6" onSubmit={handleSave}>
                <div className="flex items-center gap-6">
                  <div className="relative group">
                    <img
                      src={form.profileImage}
                      alt="Profile"
                      className="w-20 h-20 rounded-full border-4 border-yellow-400 shadow-lg object-cover"
                    />
                    <button type="button" className="absolute bottom-0 right-0 bg-yellow-400 text-blue-950 rounded-full px-3 py-1 text-xs font-bold shadow-md opacity-90 hover:opacity-100 transition-opacity duration-200 cursor-pointer">Edit</button>
                  </div>
                  <div>
                    <label className="block text-blue-900 text-sm mb-1" htmlFor="profilePic">Change Profile Picture</label>
                    <input type="file" id="profilePic" onChange={handleProfilePicChange} className="block w-full text-sm text-blue-900 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-400 file:text-blue-950 hover:file:bg-yellow-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-blue-900 text-sm mb-1" htmlFor="name">Full Name</label>
                  <input id="name" type="text" value={form.name} onChange={handleChange} className="w-full px-4 py-2 rounded-lg bg-white border border-yellow-400 text-blue-950 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
                <div>
                  <label className="block text-blue-900 text-sm mb-1" htmlFor="email">Email</label>
                  <input id="email" type="email" value={form.email} onChange={handleChange} className="w-full px-4 py-2 rounded-lg bg-white border border-yellow-400 text-blue-950 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
                <div>
                  <label className="block text-blue-900 text-sm mb-1" htmlFor="phone">Phone Number</label>
                  <input id="phone" type="text" value={form.phone} onChange={handleChange} className="w-full px-4 py-2 rounded-lg bg-white border border-yellow-400 text-blue-950 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
                <div>
                  <label className="block text-blue-900 text-sm mb-1" htmlFor="major">University Major</label>
                  <input id="major" type="text" value={form.major} onChange={handleChange} className="w-full px-4 py-2 rounded-lg bg-white border border-yellow-400 text-blue-950 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
                <div>
                  <label className="block text-blue-900 text-sm mb-1" htmlFor="gpa">Graduation GPA</label>
                  <input id="gpa" type="text" value={form.gpa} onChange={handleChange} className="w-full px-4 py-2 rounded-lg bg-white border border-yellow-400 text-blue-950 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
                <div>
                  <label className="block text-blue-900 text-sm mb-1">Location</label>
                  <div className="h-64 rounded-lg overflow-hidden border-2 border-yellow-400 mb-2 bg-white">
                    <MapContainer
                      center={form.location}
                      zoom={13}
                      style={{ height: '100%', width: '100%' }}
                      scrollWheelZoom={false}
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />
                      <LocationMarker
                        value={form.location}
                        onChange={(latlng) => setForm((prev) => ({ ...prev, location: latlng }))}
                      />
                    </MapContainer>
                  </div>
                  <div className="flex gap-4 mb-2">
                    <div>
                      <label className="block text-blue-900 text-xs mb-1" htmlFor="lat">Latitude</label>
                      <input
                        id="lat"
                        type="number"
                        step="any"
                        value={form.location.lat}
                        onChange={e =>
                          setForm(prev => ({
                            ...prev,
                            location: { ...prev.location, lat: parseFloat(e.target.value) || 0 }
                          }))
                        }
                        className="w-full px-2 py-1 rounded bg-white border border-yellow-400 text-blue-950 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-blue-900 text-xs mb-1" htmlFor="lng">Longitude</label>
                      <input
                        id="lng"
                        type="number"
                        step="any"
                        value={form.location.lng}
                        onChange={e =>
                          setForm(prev => ({
                            ...prev,
                            location: { ...prev.location, lng: parseFloat(e.target.value) || 0 }
                          }))
                        }
                        className="w-full px-2 py-1 rounded bg-white border border-yellow-400 text-blue-950 text-xs"
                      />
                    </div>
                  </div>
                  <div className="text-xs text-blue-900">
                    Click on the map or edit the fields to set your location. <br />
                    <span className="text-blue-950">Lat:</span> {form.location.lat.toFixed(5)}, <span className="text-blue-950">Lng:</span> {form.location.lng.toFixed(5)}
                  </div>
                </div>
                <button type="submit" className="w-full mt-4 bg-yellow-400 text-blue-950 font-bold py-2 rounded-lg shadow hover:bg-yellow-500 transition-colors duration-200 cursor-pointer">Save Changes</button>
                {success && <div className="text-center text-green-600 font-semibold mt-2">Profile updated successfully!</div>}
              </form>
            </div>
          )}
          {/* You can add the Attendance History section here if needed */}

          {/* Modal for job details */}
          {selectedJob && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
              <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md relative">
                <button
                  onClick={handleCloseModal}
                  className="absolute top-3 right-3 text-gray-400 hover:text-yellow-400 text-2xl font-bold cursor-pointer"
                  aria-label="Close"
                >
                  &times;
                </button>
                <h2 className="text-2xl font-bold text-yellow-600 mb-2">{selectedJob.title}</h2>
                <div className="text-blue-900 mb-1">{selectedJob.company}</div>
                <div className="text-blue-800 text-sm mb-2">Applied: {selectedJob.appliedDate}</div>
                <div className="mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold
                    ${
                      selectedJob.status === 'pending'
                        ? 'bg-yellow-500/20 text-yellow-600'
                        : selectedJob.status === 'accepted'
                        ? 'bg-green-500/20 text-green-600'
                        : selectedJob.status === 'rejected'
                        ? 'bg-red-500/20 text-red-600'
                        : 'bg-blue-500/20 text-blue-600'
                    }
                  `}>
                    {selectedJob.status.charAt(0).toUpperCase() + selectedJob.status.slice(1)}
                  </span>
                </div>
                {/* Example: Job Description */}
                <div className="mb-4">
                  <div className="font-semibold text-blue-950 mb-1">Job Description</div>
                  <div className="text-blue-900 text-sm">
                    {/* You can replace this with real data if available */}
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque euismod, nisi vel consectetur.
                  </div>
                </div>
                {/* Example: Rating */}
                <div className="mb-4">
                  <div className="font-semibold text-blue-950 mb-1">Rating</div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <span key={i} className={i <= (selectedJob.rating || 4) ? "text-yellow-400 text-xl" : "text-gray-400 text-xl"}>★</span>
                    ))}
                    <span className="ml-2 text-blue-900 text-sm">{selectedJob.rating || 4}/5</span>
                  </div>
                </div>
                {/* Add more job details/features here as needed */}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Profile; 