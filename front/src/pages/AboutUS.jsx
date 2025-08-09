import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AboutUS = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-blue-50 to-white text-[#14213d] flex flex-col">
        <div className="pt-28 pb-12 text-center relative">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-blue-950">About Us</h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Welcome to <span className="text-yellow-500 font-bold">UpToYou</span>!<br/>
            We connect job seekers and employers, making the hiring process easier, faster, and more transparent. Our platform is dedicated to empowering talents and helping companies find the right fit.
          </p>
        </div>
        <div className="max-w-5xl mx-auto w-full flex flex-col md:flex-row gap-10 px-4 pb-16">
          {/* Mission & Vision */}
          <div className="flex-1 bg-white/90 rounded-2xl p-8 shadow-2xl border border-yellow-200 backdrop-blur-md flex flex-col gap-6 justify-center">
            <div>
              <h2 className="text-2xl font-bold mb-2 text-blue-900">Our Mission</h2>
              <p className="text-gray-600">
                To empower individuals by providing equal job opportunities and to help businesses grow by connecting them with the best talents.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2 text-blue-900">Our Vision</h2>
              <p className="text-gray-600">
                To be the leading platform in the region for career development and recruitment, fostering a thriving professional community.
              </p>
            </div>
          </div>
          {/* Team Section */}
          <div className="flex-1 flex flex-col gap-6 justify-center">
            <div className="bg-white/95 rounded-3xl p-10 shadow-2xl border border-yellow-200 backdrop-blur-md">
              <h2 className="text-3xl font-extrabold mb-6 text-blue-900 text-center flex items-center justify-center gap-2">
                <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M9 20H4v-2a3 3 0 015.356-1.857M15 11a4 4 0 10-8 0 4 4 0 008 0z"/></svg>
                Meet Our Team
              </h2>
              <ul className="space-y-5">
                <li className="flex items-center gap-4 bg-yellow-50/80 rounded-xl p-4 shadow hover:scale-105 transition-transform">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-100 flex items-center justify-center shadow-lg text-xl font-bold text-blue-900 border-2 border-yellow-200">H</div>
                  <div>
                    <div className="font-semibold text-blue-900 text-base">Habib Baddour</div>
                    <div className="text-yellow-600 text-xs font-bold">Team Leader & System Analyst</div>
                  </div>
                </li>
                <li className="flex items-center gap-4 bg-yellow-50/80 rounded-xl p-4 shadow hover:scale-105 transition-transform">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-100 flex items-center justify-center shadow-lg text-xl font-bold text-blue-900 border-2 border-yellow-200">A</div>
                  <div>
                    <div className="font-semibold text-blue-900 text-base">Aya Kaddoura</div>
                    <div className="text-yellow-600 text-xs font-bold">Backend Developer</div>
                  </div>
                </li>
                <li className="flex items-center gap-4 bg-yellow-50/80 rounded-xl p-4 shadow hover:scale-105 transition-transform">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-100 flex items-center justify-center shadow-lg text-xl font-bold text-blue-900 border-2 border-yellow-200">Z</div>
                  <div>
                    <div className="font-semibold text-blue-900 text-base">Zahraa Alsous</div>
                    <div className="text-yellow-600 text-xs font-bold">Backend Developer</div>
                  </div>
                </li>
                <li className="flex items-center gap-4 bg-yellow-50/80 rounded-xl p-4 shadow hover:scale-105 transition-transform">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-100 flex items-center justify-center shadow-lg text-xl font-bold text-blue-900 border-2 border-yellow-200">B</div>
                  <div>
                    <div className="font-semibold text-blue-900 text-base">Balsam Deeb</div>
                    <div className="text-yellow-600 text-xs font-bold">UI/UX Designer</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-3xl mx-auto w-full my-10 rounded-3xl overflow-hidden relative shadow-2xl border border-yellow-100 bg-gradient-to-br from-yellow-100/80 via-yellow-50/80 to-blue-50/80 p-10 text-center flex flex-col items-center gap-4">
          <h3 className="text-3xl font-extrabold text-blue-900 mb-2 flex items-center justify-center gap-2">
            <svg className="w-7 h-7 text-yellow-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            Why Choose UpToYou?
          </h3>
          <ul className="text-gray-700 text-lg space-y-2 text-left mx-auto max-w-md">
            <li className="flex items-center gap-2"><span className="text-yellow-500">✔</span> User-friendly platform</li>
            <li className="flex items-center gap-2"><span className="text-yellow-500">✔</span> Verified job postings</li>
            <li className="flex items-center gap-2"><span className="text-yellow-500">✔</span> Fast and secure application process</li>
            <li className="flex items-center gap-2"><span className="text-yellow-500">✔</span> Dedicated support team</li>
          </ul>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default AboutUS;
