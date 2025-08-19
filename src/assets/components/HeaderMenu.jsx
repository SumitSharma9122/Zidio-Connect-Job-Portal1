import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  UserCircle2,
  Briefcase,
  Bookmark,
  LogOut,
  Bell,
  Home,
  FileText,
  BarChart2,
  Settings,
  User,
  FolderKanban,
  Users,
  HelpCircle
} from 'lucide-react';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const menuRef = useRef(null);
  const unreadCount = 3;
  const user = JSON.parse(localStorage.getItem("user"));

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
    navigate('/');
  };

  const notifications = [
    "🎯 You were shortlisted for Frontend Intern",
    "📝 New job recommendation available",
    "📨 You have 2 unread messages"
  ];

  return (
    <div className="w-screen h-screen flex text-gray-800 overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-200">
      <aside className="w-64 bg-white/90 backdrop-blur-md shadow-xl p-6 hidden md:flex flex-col space-y-6 fixed h-screen z-50 border-r">
        <h2 className="text-xl font-extrabold text-blue-700 flex items-center gap-2">
          <Briefcase size={22} />
          Zidio Connect
        </h2>
        <nav className="flex flex-col space-y-4 text-gray-700 font-medium">
          <Link to="/student-dashboard" className="flex items-center gap-3 hover:text-blue-600 transition">
            <Home size={18} /> Dashboard
          </Link>
          <Link to="/my-resume" className="flex items-center gap-3 hover:text-blue-600 transition">
            <FileText size={18} /> My Resume
          </Link>
          <Link to="/applications" className="flex items-center gap-3 hover:text-blue-600 transition">
            <Bookmark size={18} /> Applications
          </Link>
          <Link to="/analytics" className="flex items-center gap-3 hover:text-blue-600 transition">
            <BarChart2 size={18} /> Analytics
          </Link>
          <Link to="/saved-jobs" className="flex items-center gap-3 hover:text-blue-600 transition">
            <FolderKanban size={18} /> Saved Jobs
          </Link>
          <Link to="/connections" className="flex items-center gap-3 hover:text-blue-600 transition">
            <Users size={18} /> Connections
          </Link>
          <Link to="/support" className="flex items-center gap-3 hover:text-blue-600 transition">
            <HelpCircle size={18} /> Support
          </Link>
        </nav>
        <div className="mt-auto">
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="ml-0 md:ml-64 w-full p-6 md:p-10 overflow-y-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
          <div>
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-700 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Welcome, {user?.fullName || "Student"} 👋
            </h1>
            <p className="text-gray-500 mt-1">Here’s your personalized dashboard view.</p>
          </div>

          <div className="relative flex items-center gap-4 mt-6 md:mt-0" ref={menuRef}>
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfileMenu(false);
                }}
                className="text-blue-600 hover:text-blue-700 transition relative"
              >
                <Bell size={24} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-72 bg-white shadow-lg rounded-lg p-4 text-sm z-50">
                  <p className="font-semibold text-gray-700 mb-2 border-b pb-1">🔔 Notifications</p>
                  <ul className="space-y-2 text-gray-600 max-h-48 overflow-y-auto">
                    {notifications.map((note, i) => (
                      <li key={i} className="hover:bg-gray-50 rounded p-2">{note}</li>
                    ))}
                  </ul>
                  <Link to="/notifications" className="block text-right text-blue-600 mt-2 text-xs hover:underline">
                    View all notifications
                  </Link>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowNotifications(false);
                }}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white"
              >
                <UserCircle2 size={22} />
              </button>
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg text-sm py-2 z-50">
                  <div className="px-4 py-2 border-b">
                    <p className="font-semibold text-gray-800">{user?.fullName}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>
                  <Link to="/profile" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition">
                    <User size={14} /> My Profile
                  </Link>
                  <Link to="/settings" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition">
                    <Settings size={14} /> Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 transition"
                  >
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow text-center">
            <p className="text-sm text-gray-500">Total Applications</p>
            <p className="text-2xl font-bold text-blue-700">12</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow text-center">
            <p className="text-sm text-gray-500">Interviews Scheduled</p>
            <p className="text-2xl font-bold text-green-600">3</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow text-center">
            <p className="text-sm text-gray-500">Profile Completion</p>
            <p className="text-2xl font-bold text-purple-600">85%</p>
          </div>
        </div>
      </main>
    </div>
  );
}
