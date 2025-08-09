import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-[#14213d] text-yellow-100 pt-12 pb-6 px-4">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 justify-center text-center md:text-center">
      {/* Logo and Description */}
      <div className="flex flex-col items-center">
        <div className="text-2xl font-extrabold mb-2 tracking-widest">
          <span className="text-yellow-300">UpTo</span><span className="text-yellow-100">You</span>
        </div>
        <p className="text-sm text-yellow-200 leading-relaxed">UpToYou helps you find flexible, part-time, and daily work opportunities across Syria. Discover jobs in restaurants, shops, delivery, care, and more. Your next opportunity is just a click away!</p>
      </div>
      {/* Quick Links */}
      <div className="flex flex-col items-center">
        <div className="font-bold mb-3 text-yellow-300">Quick Links</div>
        <ul className="space-y-2 text-yellow-100 text-sm">
          <li><Link to="/" className="hover:text-yellow-300 transition">Home</Link></li>
          <li><Link to="/find-jobs" className="hover:text-yellow-300 transition">Find Jobs</Link></li>
          <li><Link to="/categories" className="hover:text-yellow-300 transition">Categories</Link></li>
          <li><Link to="/about" className="hover:text-yellow-300 transition">About</Link></li>
          <li><Link to="/contact" className="hover:text-yellow-300 transition">Contact</Link></li>
        </ul>
      </div>
      {/* Job Categories */}
      <div className="flex flex-col items-center">
        <div className="font-bold mb-3 text-yellow-300">Popular Categories</div>
        <ul className="space-y-2 text-yellow-100 text-sm">
          <li>Restaurant & Food</li>
          <li>Shop & Retail</li>
          <li>Delivery</li>
          <li>Cleaning</li>
          <li>Babysitting</li>
        </ul>
      </div>
      {/* Contact Info */}
      <div className="flex flex-col items-center">
        <div className="font-bold mb-3 text-yellow-300">Contact & Info</div>
        <div className="text-yellow-100 text-sm mb-2">Damascus, Syria<br />SyriaJobs Office</div>
        <div className="font-bold mb-1 text-yellow-300">Support</div>
        <div className="text-yellow-100 text-sm">info@syrianjobs.com<br />+963 11 1234567</div>
        <div className="font-bold mt-2 mb-1 text-yellow-300">Working Hours</div>
        <div className="text-yellow-100 text-sm">Sunday - Thursday 09:00 - 17:00</div>
      </div>
    </div>
    <div className="border-t border-yellow-300/30 pt-4 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto">
      <div className="text-xs text-yellow-100">&copy; {new Date().getFullYear()} UpToYou. All rights reserved.</div>
      <div className="flex gap-4 mt-2 md:mt-0">
        <a href="#" className="hover:text-yellow-300" aria-label="Facebook"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 5 3.657 9.127 8.438 9.877v-6.987h-2.54v-2.89h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.632.771-1.632 1.562v1.875h2.773l-.443 2.89h-2.33v6.987C18.343 21.127 22 17 22 12z"/></svg></a>
        <a href="#" className="hover:text-yellow-300" aria-label="Twitter"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557a9.93 9.93 0 01-2.828.775 4.932 4.932 0 002.165-2.724c-.951.564-2.005.974-3.127 1.195A4.92 4.92 0 0016.616 3c-2.73 0-4.942 2.21-4.942 4.932 0 .386.045.762.127 1.124C7.728 8.807 4.1 6.884 1.671 3.965c-.423.722-.666 1.561-.666 2.475 0 1.708.87 3.216 2.188 4.099a4.904 4.904 0 01-2.239-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.936 4.936 0 01-2.224.084c.627 1.956 2.444 3.377 4.6 3.417A9.867 9.867 0 010 21.543a13.94 13.94 0 007.548 2.209c9.057 0 14.009-7.496 14.009-13.986 0-.213-.005-.425-.014-.636A9.936 9.936 0 0024 4.557z"/></svg></a>
        <a href="#" className="hover:text-yellow-300" aria-label="YouTube"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a2.993 2.993 0 00-2.107-2.117C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.391.569A2.993 2.993 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a2.993 2.993 0 002.107 2.117C4.5 20.5 12 20.5 12 20.5s7.5 0 9.391-.569a2.993 2.993 0 002.107-2.117C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.75 15.568V8.432L15.818 12 9.75 15.568z"/></svg></a>
        <a href="#" className="hover:text-yellow-300" aria-label="Pinterest"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12c0 4.991 3.657 9.127 8.438 9.877v-6.987h-2.54v-2.89h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.632.771-1.632 1.562v1.875h2.773l-.443 2.89h-2.33v6.987C18.343 21.127 22 17 22 12c0-6.627-5.373-12-12-12z"/></svg></a>
      </div>
    </div>
  </footer>
);

export default Footer; 