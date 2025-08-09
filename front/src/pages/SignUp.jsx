import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Custom animation styles
const fadeInStyle = {
  animation: 'fade-in-up 0.8s cubic-bezier(.4,0,.2,1) both'
};

// Add keyframes in a <style> tag (for demo, ideally in CSS file)
const FadeInKeyframes = () => (
  <style>{`
    @keyframes fade-in-up {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes shine-move {
      0% { left: -30%; opacity: 0.2; }
      50% { left: 110%; opacity: 0.5; }
      100% { left: -30%; opacity: 0.2; }
    }
    @keyframes circle-float {
      0% { transform: translateY(0) scale(1); opacity: 0.25; }
      50% { transform: translateY(-30px) scale(1.08); opacity: 0.4; }
      100% { transform: translateY(0) scale(1); opacity: 0.25; }
    }
    @keyframes texture-move {
      0% { transform: translateY(0) scale(1); opacity: 0.10; }
      50% { transform: translateY(20px) scale(1.03); opacity: 0.18; }
      100% { transform: translateY(0) scale(1); opacity: 0.10; }
    }
  `}</style>
);

const AnimatedTexture = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none -z-10"
    style={{ animation: 'texture-move 7s ease-in-out infinite' }}
    width="100%" height="100%" fill="none"
  >
    <defs>
      <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.5" fill="#f7e9b6" opacity="0.18" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#dots)" />
  </svg>
);

const SignUp = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    // address: "",
    password: "",
    confirmPassword: "",
    userType: "jobseeker",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
   e.preventDefault();

   const role = form.userType === "jobseeker" ? "seeker" : "employer";

   const payload = {
     name: form.username,
     email: form.email,
     phone: form.phone,
     password: form.password,
     confirmPassword: form.confirmPassword,
     role,
   };

   try {
     const res = await axios.post(
       "http://localhost:3333/api/auth/signup",
       payload
     );
     const { token, message: user } = res.data;

     // ✅ تخزين البيانات في localStorage
     localStorage.setItem("token", token);
     localStorage.setItem("user", JSON.stringify(user));

     // Redirect based on role
     if (user.role === "admin") {
       navigate("/admin-dashboard");
     } else if (user.role === "employer") {
       navigate("/employer-dashboard");
     } else {
       navigate("/");
     }
   } catch (error) {
     console.error(error);
     alert("Signup failed!");
   }
 };


  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-white to-yellow-100 min-h-screen flex flex-col pt-20 overflow-hidden">
      <FadeInKeyframes />
      <AnimatedTexture />
      {/* Blurred Glow Shapes with animation */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-yellow-50 rounded-full filter blur-4xl opacity-30 -z-10" style={fadeInStyle}></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-50 rounded-full filter blur-4xl opacity-30 -z-10" style={fadeInStyle}></div>
      <div className="absolute top-1/2 left-1/2 w-[28rem] h-[28rem] bg-yellow-50 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2 -z-10" style={fadeInStyle}></div>
      {/* Animated Shine Effect */}
      <div className="pointer-events-none absolute top-1/4 left-0 w-1/3 h-24 bg-gradient-to-r from-yellow-100 via-white to-yellow-100 opacity-30 blur-2xl rounded-full -z-10"
        style={{
          animation: 'shine-move 4s linear infinite',
        }}
      ></div>
      {/* Animated Floating Circle */}
      <div className="absolute bottom-20 left-1/3 w-60 h-60 bg-yellow-100 rounded-full filter blur-2xl opacity-25 -z-10"
        style={{
          animation: 'circle-float 5s ease-in-out infinite',
        }}
      ></div>
      {/* White overlay for extra softness */}
      <div className="absolute inset-0 bg-white/60 pointer-events-none -z-10"></div>
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-2 py-4 md:py-2">
        <div className="w-full max-w-3xl bg-transparent rounded-3xl shadow-2xl ring-1 ring-yellow-50 flex flex-col md:flex-row overflow-hidden relative" style={fadeInStyle}>
          {/* Left Side */}
          <div className="flex-1 flex flex-col justify-center px-6 py-6 bg-transparent text-gray-700 relative" style={fadeInStyle}>
            <div className="mb-6">
              <span className="text-yellow-500 font-bold text-lg tracking-widest">
                JOIN FOR FREE
              </span>
              <h1 className="mt-3 text-2xl md:text-3xl font-extrabold leading-tight text-blue-900">
                Unleash the traveler{" "}
                <span className="text-yellow-500">inside YOU</span>,<br />
                Enjoy your Dream Vacation
              </h1>
              <p className="mt-3 text-gray-500 text-sm max-w-md">
                Get started with the easiest and most secure website to buy travel tickets.
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex-1 flex flex-col justify-center items-center bg-transparent py-6 px-2 md:px-6">
            <div className="w-full max-w-sm rounded-2xl shadow-xl p-6 flex flex-col items-center backdrop-blur-md border border-yellow-50" style={fadeInStyle}>
              <h2 className="text-2xl font-bold text-blue-900 mb-6">
                Create <span className="text-yellow-500">new account.</span>
              </h2>
              <form
                onSubmit={handleSubmit}
                className="w-full flex flex-col gap-3"
              >
                {/* User Type */}
                <div className="flex justify-center gap-3 mb-1">
                  <label
                    className={`px-3 py-1.5 rounded-lg cursor-pointer font-semibold border transition ${
                      form.userType === "jobseeker"
                        ? "bg-blue-900  text-white border-blue-900 "
                        : "bg-yellow-50/60 text-blue-900 border-yellow-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="userType"
                      value="jobseeker"
                      checked={form.userType === "jobseeker"}
                      onChange={handleChange}
                      className="hidden"
                    />
                    Job Seeker
                  </label>
                  <label
                    className={`px-3 py-1.5 rounded-lg cursor-pointer font-semibold border transition ${
                      form.userType === "employer"
                        ? "bg-blue-900  text-white border-blue-900 "
                        : "bg-white/20 text-blue-900 border-blue-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="userType"
                      value="employer"
                      checked={form.userType === "employer"}
                      onChange={handleChange}
                      className="hidden"
                    />
                    Employer
                  </label>
                </div>

                {/* Username */}
                <div className="flex flex-col gap-0.5">
                  <label htmlFor="username" className="text-xs font-medium text-blue-900 pl-1">
                    {form.userType === 'employer' ? 'Company Name' : 'Username'}
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    placeholder={form.userType === 'employer' ? 'Company Name' : 'Username'}
                    className="w-full bg-yellow-50/40 text-blue-900 rounded-lg py-2 pl-3 pr-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white/80 placeholder:text-gray-400 transition-all duration-200 border border-yellow-50 text-sm"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-0.5">
                  <label htmlFor="email" className="text-xs font-medium text-blue-900 pl-1">
                    {form.userType === 'employer' ? 'Company Email' : 'Email'}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder={form.userType === 'employer' ? 'Company Email' : 'Email'}
                    className="w-full bg-yellow-50/40 text-blue-900 rounded-lg py-2 pl-3 pr-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white/80 placeholder:text-gray-400 transition-all duration-200 border border-yellow-50 text-sm"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-0.5">
                  <label htmlFor="phone" className="text-xs font-medium text-blue-900 pl-1">
                    {form.userType === 'employer' ? 'Company Phone' : 'Phone'}
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder={form.userType === 'employer' ? 'Company Phone' : 'Phone'}
                    className="w-full bg-yellow-50/40 text-blue-900 rounded-lg py-2 pl-3 pr-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white/80 placeholder:text-gray-400 transition-all duration-200 border border-yellow-50 text-sm"
                  />
                </div>

                {/* Password */}
                <div className="flex flex-col gap-0.5 relative">
                  <label htmlFor="password" className="text-xs font-medium text-blue-900 pl-1">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Password"
                    className="w-full bg-yellow-50/40 text-blue-900 rounded-lg py-2 pl-3 pr-8 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white/80 placeholder:text-gray-400 transition-all duration-200 border border-yellow-50 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-7 text-blue-900 hover:text-yellow-500 transition text-xs"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {/* Confirm Password */}
                <div className="flex flex-col gap-0.5">
                  <label htmlFor="confirmPassword" className="text-xs font-medium text-blue-900 pl-1">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm Password"
                    className="w-full bg-yellow-50/40 text-blue-900 rounded-lg py-2 pl-3 pr-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white/80 placeholder:text-gray-400 transition-all duration-200 border border-yellow-50 text-sm"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="mt-1 bg-blue-900 hover:bg-yellow-400 hover:text-blue-900 text-white font-bold py-3 rounded-xl shadow-lg transition-all duration-200 text-lg tracking-wider"
                >
                  Create Account
                </button>

                <div className="text-center text-blue-700 mt-2 text-sm">
                  Already a member?{" "}
                  <Link to="/login" className="text-blue-900 underline">
                    Log in
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
