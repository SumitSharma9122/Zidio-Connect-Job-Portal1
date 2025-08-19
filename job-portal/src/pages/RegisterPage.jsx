import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Lock, Phone, MapPin, BookOpen } from 'lucide-react';

// 🔷 Reusable Input Field Component
const InputField = ({ icon: Icon, name, placeholder, type = "text", value, onChange }) => (
  <div className="relative">
    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
      <Icon size={18} />
    </span>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required
      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
    />
  </div>
);

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
    phoneNumber: '',
    city: '',
    course: ''
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("❗ Passwords do not match.");
      return;
    }

    try {
      // ✅ Update endpoint to match Spring Boot context path
     const res = await axios.post("http://localhost:9090/api/auth/register", formData);

      alert("✅ Registration successful!");
    } catch (err) {
      const msg = err.response?.data?.message || err.message;
      if (msg.toLowerCase().includes("already")) {
        alert("⚠️ You are already registered. Please login.");
      } else {
        alert("❌ Registration failed. " + msg);
      }
      console.error("Registration error:", msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-200 to-white px-4 py-10">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8 sm:p-12 transition duration-500 ease-in-out transform hover:scale-[1.01]">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-blue-700">Zidio Connect</h1>
          <p className="text-sm text-gray-500 mt-2">Your Gateway to Career & Opportunities</p>
        </div>

        <h2 className="text-2xl font-bold text-center text-blue-800 mb-4">Create Your Account</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField icon={User} name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} />
          <InputField icon={Mail} name="email" placeholder="Email Address" type="email" value={formData.email} onChange={handleChange} />
          <InputField icon={Phone} name="phoneNumber" placeholder="Phone Number" value={formData.phoneNumber} onChange={handleChange} />
          <InputField icon={MapPin} name="city" placeholder="City" value={formData.city} onChange={handleChange} />
          <InputField icon={BookOpen} name="course" placeholder="Course" value={formData.course} onChange={handleChange} />
          <InputField icon={Lock} name="password" placeholder="Password" type="password" value={formData.password} onChange={handleChange} />
          <InputField icon={Lock} name="confirmPassword" placeholder="Confirm Password" type="password" value={formData.confirmPassword} onChange={handleChange} />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          >
            <option value="">Select Role</option>
            <option value="seeker">Student</option>
            <option value="recruiter">Recruiter</option>
          </select>

          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-lg transition duration-300"
          >
            🚀 Register Now
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:underline font-medium">
            Login here
          </Link>
        </p>

        <div className="text-center text-xs text-gray-400 mt-6">
          &copy; {new Date().getFullYear()} Zidio Connect — All rights reserved.
        </div>
      </div>
    </div>
  );
}
