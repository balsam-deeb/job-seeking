import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-blue-50 to-white text-[#14213d] flex flex-col">
        {/* Header */}
        <div className="pt-28 pb-8 text-center relative">
          
          <h1 className="text-4xl md:text-5xl font-extrabold mb-2 tracking-tight text-blue-950">
            Contact Us
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            We'd love to hear from you! Reach out for any questions, feedback,
            or partnership opportunities.
          </p>
        </div>
        {/* Main Content */}
        <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row gap-10 px-4 pb-16">
          {/* Contact Form */}
          <div className="bg-white/90 rounded-2xl p-10 flex-1 max-w-md mx-auto md:mx-0 shadow-2xl border border-yellow-200 backdrop-blur-md">
            <h2 className="text-2xl font-bold mb-2 text-blue-900">
              Send a Message
            </h2>
            <p className="text-gray-500 mb-6">
              Fill out the form and our team will get back to you soon.
            </p>
            <form className="flex flex-col gap-5">
              <input
                type="text"
                placeholder="Your Name"
                className="bg-yellow-50 text-blue-900 border border-yellow-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="bg-yellow-50 text-blue-900 border border-yellow-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition"
              />
              <input
                type="text"
                placeholder="Subject"
                className="bg-yellow-50 text-blue-900 border border-yellow-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition"
              />
              <textarea
                placeholder="Your Message..."
                rows={4}
                className="bg-yellow-50 text-blue-900 border border-yellow-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition resize-none"
              />
              <button
                type="submit"
                className="mt-2 bg-gradient-to-r from-yellow-300 to-yellow-400 text-blue-950 font-bold py-2 rounded-full shadow hover:from-yellow-400 hover:to-yellow-500 hover:scale-105 transition-all cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
          {/* Contact Info & Map */}
          <div className="flex-1 flex flex-col gap-8 justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 bg-white/80 rounded-xl p-5 shadow border border-yellow-100">
                <span className="bg-yellow-200 p-3 rounded-full shadow">
                  <svg
                    className="w-7 h-7 text-blue-900"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22 16.92V19a2 2 0 01-2 2A19.72 19.72 0 013 5a2 2 0 012-2h2.09a2 2 0 012 1.72c.13.81.36 1.6.7 2.34a2 2 0 01-.45 2.11l-.27.27a16 16 0 006.29 6.29l.27-.27a2 2 0 012.11-.45c.74.34 1.53.57 2.34.7A2 2 0 0122 16.92z" />
                  </svg>
                </span>
                <div>
                  <div className="text-gray-400 text-xs">Phone</div>
                  <div className="font-semibold text-blue-900">
                    +6282 4032 567
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/80 rounded-xl p-5 shadow border border-yellow-100">
                <span className="bg-yellow-200 p-3 rounded-full shadow">
                  <svg
                    className="w-7 h-7 text-blue-900"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M16 12H8m8 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </span>
                <div>
                  <div className="text-gray-400 text-xs">Email</div>
                  <div className="font-semibold text-blue-900">
                    Example@Email.Com
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/80 rounded-xl p-5 shadow border border-yellow-100">
                <span className="bg-yellow-200 p-3 rounded-full shadow">
                  <svg
                    className="w-7 h-7 text-blue-900"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 17.472A10.05 10.05 0 0112 19c-5.523 0-10-4.477-10-10" />
                    <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <div>
                  <div className="text-gray-400 text-xs">Whatsapp</div>
                  <div className="font-semibold text-blue-900">
                    082-245-7253
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/80 rounded-xl p-5 shadow border border-yellow-100">
                <span className="bg-yellow-200 p-3 rounded-full shadow">
                  <svg
                    className="w-7 h-7 text-blue-900"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 1118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <div className="text-gray-400 text-xs">Office</div>
                  <div className="font-semibold text-blue-900">
                    2443 Oak Ridge Omaha, GA 45065
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-yellow-100 mt-2 flex-1 flex">
              <iframe
                title="map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=36.2700%2C33.4700%2C36.3200%2C33.5300&layer=mapnik&marker=33.5138%2C36.2765"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
       
        <Footer />
      </div>
    </>
  );
};

export default Contact;
