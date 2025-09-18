import React, { useState } from 'react';
import { Bell, Mail, User, ChevronDown } from 'lucide-react';

function Header({ onToggleSidebar }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  return (
<header className="bg-teal-700 text-white p-4 flex justify-between items-center shadow-md">
      <div className="flex items-center space-x-4">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-md hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
          aria-label="Toggle Sidebar"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        </button>
        <div className="relative">
          <input
            type="text"
            placeholder="Search in HRMS"
            className="bg-white text-gray-800 placeholder-gray-500 rounded-md py-2 px-4 w-64 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs text-gray-500">CTRL + /</span>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-full hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500">
          <Bell className="w-5 h-5" />
        </button>
        <button className="p-2 rounded-full hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500">
          <Mail className="w-5 h-5" />
        </button>
        <div className="relative">
          <button
            onClick={toggleProfile}
            className="flex items-center space-x-2 p-2 rounded-full hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <img
              src="https://i.pravatar.cc/150?img=1"
              alt="User Profile"
              className="w-8 h-8 rounded-full"
            />
            <ChevronDown className="w-4 h-4" />
          </button>
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-md shadow-lg py-2 z-10">
              <a href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">Profile</a>
              <a href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">Settings</a>
              <a href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">Logout</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;