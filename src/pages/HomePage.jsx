import React from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-br from-white to-blue-100 text-center px-4">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-700 mb-6">
        Welcome to Job & Internship Portal
      </h1>

      <p className="text-gray-600 text-lg sm:text-xl mb-10 max-w-xl">
        Find opportunities that match your passion and skills.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          to="/register"
          className="px-8 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Register
        </Link>
        <Link
          to="/login" 
          className="px-8 py-3 bg-white text-blue-700 border border-blue-600 rounded-lg shadow-md hover:bg-blue-50 transition"
        >
          Login
        </Link>
      </div>
    </div>
  );
}
