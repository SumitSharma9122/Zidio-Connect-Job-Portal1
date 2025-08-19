import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UserCircle2,
  Briefcase,
  Bookmark,
  LogOut,
  Bell,
  Home,
  FileText,
  BarChart2,
} from 'lucide-react';

export default function StudentDashboard() {
  const navigate = useNavigate();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg">
        <div className="text-2xl font-bold text-blue-600 p-6 border-b border-gray-200">Zidio Connect</div>
        <nav className="flex flex-col gap-4 p-6 text-gray-700">
          <button className="flex items-center gap-3 hover:text-blue-600">
            <Home size={20} /> Home
          </button>
          <button className="flex items-center gap-3 hover:text-blue-600">
            <Briefcase size={20} /> Applied Jobs
          </button>
          <button className="flex items-center gap-3 hover:text-blue-600">
            <Bookmark size={20} /> Saved Jobs
          </button>
          <button className="flex items-center gap-3 hover:text-blue-600">
            <FileText size={20} /> Resume
          </button>
          <button className="flex items-center gap-3 hover:text-blue-600">
            <BarChart2 size={20} /> Insights
          </button>
          <button onClick={handleLogout} className="flex items-center gap-3 text-red-600 hover:text-red-800 mt-6">
            <LogOut size={20} /> Logout
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <div className="flex items-center gap-4 relative" ref={menuRef}>
            <button onClick={() => setShowNotifications(!showNotifications)}>
              <Bell className="text-gray-600 hover:text-blue-600" size={24} />
            </button>
            <button onClick={() => setShowProfileMenu(!showProfileMenu)}>
              <UserCircle2 className="text-gray-600 hover:text-blue-600" size={30} />
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute top-10 right-12 w-64 bg-white shadow-md rounded-lg z-50 p-4">
                <p className="text-sm text-gray-700 font-medium">No new notifications</p>
              </div>
            )}

            {/* Profile Menu Dropdown */}
            {showProfileMenu && (
              <div className="absolute top-10 right-0 w-40 bg-white shadow-md rounded-lg z-50">
                <button
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => navigate("/profile")}
                >
                  Profile
                </button>
                <button
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-100"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Content area */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-blue-600 mb-4">Welcome, Student!</h2>
          <p className="text-gray-600">Start applying to jobs and internships that match your interests.</p>
        </div>
      </main>
    </div>
  );
}
