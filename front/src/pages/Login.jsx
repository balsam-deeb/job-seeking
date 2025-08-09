import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
  `}</style>
);

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3333/api/auth/login",
        form
      );

      const { token, user } = res.data;

      // تخزين البيانات في localStorage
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

      // alert("Login successful!");
    } catch (err) {
      console.error(err);
      alert("Login failed! تأكد من البريد الإلكتروني وكلمة المرور.");
    }
  };

  return (
    <div className="relative bg-gradient-to-br from-yellow-50 via-white to-yellow-50 min-h-screen flex flex-col pt-20 overflow-hidden">
      <FadeInKeyframes />
      {/* Blurred Glow Shapes with animation */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-yellow-50 rounded-full filter blur-4xl opacity-30 -z-10" style={fadeInStyle}></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-50 rounded-full filter blur-4xl opacity-30 -z-10" style={fadeInStyle}></div>
      <div className="absolute top-1/2 left-1/2 w-[28rem] h-[28rem] bg-yellow-50 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2 -z-10" style={fadeInStyle}></div>
      {/* White overlay for extra softness */}
      <div className="absolute inset-0 bg-white/60 pointer-events-none -z-10"></div>
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-2 py-8">
        <div className="w-full max-w-md rounded-2xl shadow-xl p-10 flex flex-col items-center backdrop-blur-md border border-yellow-50 bg-white/80" style={fadeInStyle}>
          <h2 className="text-3xl font-bold text-blue-900 mb-8">Log In <span className="text-yellow-500">to your account</span></h2>
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
            {/* Email */}
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-sm font-medium text-blue-900 pl-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full bg-yellow-50/40 text-blue-900 rounded-lg py-3 pl-4 pr-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white/80 placeholder:text-gray-400 transition-all duration-200 border border-yellow-50"
              />
            </div>
            {/* Password */}
            <div className="flex flex-col gap-1 relative">
              <label htmlFor="password" className="text-sm font-medium text-blue-900 pl-1">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full bg-yellow-50/40 text-blue-900 rounded-lg py-3 pl-4 pr-10 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white/80 placeholder:text-gray-400 transition-all duration-200 border border-yellow-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-9 text-blue-900 hover:text-yellow-500 transition cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {/* Remember me and forgot password */}
            <div className="flex items-center justify-between mt-2 text-base text-gray-500">
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="checkbox" className="accent-blue-600" />
                Remember me
              </label>
              <Link to="#" className="hover:underline">Forgot password?</Link>
            </div>
            {/* Submit */}
            <button
              type="submit"
              className="mt-2 bg-blue-900 hover:bg-yellow-400 hover:text-blue-900 text-white font-bold py-4 rounded-xl shadow-lg transition-all duration-200 text-xl tracking-wider cursor-pointer"
            >
              LOGIN
            </button>
          </form>
          <div className="flex justify-between w-full mt-6 text-base">
            <span className="text-blue-700">Don't have an account?</span>
            <Link to="/signup" className="text-blue-600 hover:underline font-semibold">Sign Up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
