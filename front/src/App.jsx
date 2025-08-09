// export default App;
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FindJobs from "./pages/FindJobs";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import EmployerDashboard from "./pages/EmployerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Surveys from "./pages/Surveys";
import { initialJobs } from "./components/data"; // Assuming job data is moved to a separate file
import "./App.css";
import AboutUS from "./pages/AboutUS";

function App() {
  const [jobs, setJobs] = useState(initialJobs);

  const addJob = (newJob) => {
    setJobs((prevJobs) => [newJob, ...prevJobs]);
  };

  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Home jobs={jobs} />} />
          <Route path="/find-jobs" element={<FindJobs />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/about" element={<AboutUS />} />
          <Route
            path="/employer-dashboard"
            element={<EmployerDashboard addJob={addJob} />}
          />
          <Route
            path="/admin-dashboard"
            element={<AdminDashboard addJob={addJob} />}
          />
          <Route path="/surveys" element={<Surveys />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
