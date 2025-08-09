import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/LOGO.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("token"));
    // Listen to storage changes (for multi-tab logout)
    const onStorage = () => setIsLoggedIn(!!localStorage.getItem("token"));
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    // جلب الدور من localStorage.user إذا كان موجوداً
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        setRole(user.role || null);
      } else {
        setRole(null);
      }
    } catch {
      setRole(null);
    }
  }, [isLoggedIn]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setRole(null);
    navigate("/login");
  };

  const location = useLocation();
  // Determine active nav based on current path
  const getActiveNav = () => {
    if (location.pathname === "/" || location.pathname === "") return "home";
    if (location.pathname.startsWith("/contact")) return "contact";
    if (location.pathname.startsWith("/find-jobs")) return "find-jobs";
    if (location.pathname.startsWith("/surveys")) return "surveys";
    return "";
  };
  const activeNav = getActiveNav();

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 border-b border-yellow-200 py-4 px-4 md:px-0 transition-shadow backdrop-blur-md bg ${
        scrolled
          ? "bg-blue-950 shadow-[0_4px_16px_0_rgba(0,0,0,0.08)]"
          : "bg-blue-950 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="block relative" style={{ lineHeight: 0 }}>
          <img
            src={logo}
            alt="UpToYou Logo"
            className="h-24 w-auto object-contain -my-6 md:-my-8"
            style={{ maxHeight: "60px", minHeight: "30px" }}
          />
        </Link>
        <div className="flex items-center gap-8">
          <ul className="hidden md:flex gap-6 text-yellow-100 font-medium">
            <li>
              <Link
                to="/"
                className={`px-3 py-1 rounded-lg transition font-semibold ${
                  activeNav === "home"
                    ? "bg-yellow-100/10 text-yellow-300"
                    : "hover:bg-yellow-100/10 hover:text-yellow-300"
                }`}
              >
                Home
              </Link>
            </li>
            {/* <li>
              <a
                href="#about"
                className={`px-3 py-1 rounded-lg transition font-semibold hover:bg-yellow-100/10 hover:text-yellow-300`}
              >
                About Us
              </a>
            </li> */}
            {/* إظهار كلمة Services فقط إذا كان الدور seeker */}
            {role === "seeker" && (
              <li>
                <Link
                  to="/surveys"
                  className={`px-3 py-1 rounded-lg transition font-semibold ${
                    activeNav === "surveys"
                      ? "bg-yellow-100/10 text-yellow-300"
                      : "hover:bg-yellow-100/10 hover:text-yellow-300"
                  }`}
                >
                  Services
                </Link>
              </li>
            )}
            <li>
              <Link
                to="/contact"
                className={`px-3 py-1 rounded-lg transition font-semibold ${
                  activeNav === "contact"
                    ? "bg-yellow-100/10 text-yellow-300"
                    : "hover:bg-yellow-100/10 hover:text-yellow-300"
                }`}
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={`px-3 py-1 rounded-lg transition font-semibold ${
                  activeNav === "about"
                    ? "bg-yellow-100/10 text-yellow-300"
                    : "hover:bg-yellow-100/10 hover:text-yellow-300"
                }`}
              >
                About Us
              </Link>
            </li>
            {role === "seeker" && <li>
              <Link
                to="/find-jobs"
                className={`px-3 py-1 rounded-lg transition font-semibold ${
                  activeNav === "find-jobs"
                    ? "bg-yellow-100/10 text-yellow-300"
                    : "hover:bg-yellow-100/10 hover:text-yellow-300"
                }`}
              >
                Find Jobs
              </Link>
            </li>}
          </ul>
        </div>
        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          {!isLoggedIn && (
            <>
              <Link
                to="/login"
                className="bg-yellow-100/10 border border-yellow-300 text-yellow-200 px-5 py-2 rounded-md font-semibold hover:bg-yellow-200/20 hover:text-yellow-300 shadow transition"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="bg- text-yellow-100 px-5 py-2 rounded-md font-semibold hover:bg-yellow-300 hover:text-blue-950 shadow transition"
              >
                Sign Up
              </Link>
            </>
          )}
          {isLoggedIn && (
            <>
              <Link
                to="/profile"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-yellow-100/10 hover:bg-yellow-200/20 transition"
              >
                <svg
                  className="w-6 h-6 text-yellow-200"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                </svg>
              </Link>
              <button
                onClick={handleLogout}
                className="bg-yellow-100/10 border border-yellow-300 text-yellow-200 px-5 py-2 rounded-md font-semibold hover:bg-yellow-200/20 hover:text-yellow-300 shadow transition"
              >
                Log out
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
