import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // ✅ Updated backend endpoint with /secure context
      const response = await axios.post("http://localhost:9090/api/auth/login", {
        email,
        password
      });

      const data = response.data;

      if (data && data.token) {
        alert("✅ Login successful!");

        // ✅ Save token & user info
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        // ✅ Navigate by role
        const role = data.user.role;
        if (role === 'seeker') {
          navigate("/student-dashboard");
        } else if (role === 'recruiter') {
          navigate("/recruiter-dashboard");
        } else {
          alert("⚠️ Unknown role: " + role);
        }

      } else {
        alert("❌ Invalid credentials.");
      }

    } catch (err) {
      const message = err.response?.data?.message || err.message;
      alert("❌ Login failed. " + message);
      console.error("Login error:", message);
    }
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-white to-blue-100 px-4">
      <div className="w-full max-w-md p-8 sm:p-10 bg-white rounded-2xl shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-extrabold text-blue-700">Zidio Connect</h1>
          <a href="#" className="text-sm text-blue-600 hover:underline font-medium">Help</a>
        </div>

        <h2 className="text-3xl font-bold text-center text-blue-700 mb-4">Welcome Back</h2>
        <p className="text-center text-gray-500 text-sm mb-8">
          Sign in to access your dashboard and explore opportunities.
        </p>

        <form className="space-y-5" onSubmit={handleLogin}>
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              required
            />
            <div className="text-right mt-1">
              <Link to="/forgot-password" className="text-xs text-blue-500 hover:underline">
                Forgot password?
              </Link>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition"
          >
            Sign In
          </button>
        </form>

        <div className="my-6 flex items-center justify-between">
          <span className="border-b border-gray-300 w-1/4"></span>
          <span className="text-gray-500 text-sm">OR</span>
          <span className="border-b border-gray-300 w-1/4"></span>
        </div>

        <p className="text-center text-sm text-gray-600">
          Don’t have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:underline font-medium">
            Register here
          </Link>
        </p>

        <footer className="text-center text-xs text-gray-400 mt-8">
          &copy; {new Date().getFullYear()} Zidio Connect — All rights reserved.
        </footer>
      </div>
    </div>
  );
}
