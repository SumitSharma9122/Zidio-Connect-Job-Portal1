// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboard from './pages/StudentDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import AdminPanel from './pages/AdminPanel';
import JobBoard from './pages/JobBoard';
import ForgotPassword from './pages/ForgotPassword';
import JobList from './assets/components/JobList';
import PostJob from './assets/components/PostJob';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
        <Route path="/job-board" element={<JobBoard />} />
        <Route path="/forgot-password" element={<ForgotPassword />} /> 
        <Route path="/job-list" element={<JobList />} />
        <Route path="/post-job" element={<PostJob />} />
        {/* Add more routes as needed */}
      </Routes>
    </Router>
  );
}

export default App;
