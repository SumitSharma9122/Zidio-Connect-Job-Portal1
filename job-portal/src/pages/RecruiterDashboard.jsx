import React from 'react';

const RecruiterDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Recruiter Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your job postings and review candidates easily.</p>
        </div>

        {/* Recruiter Info Card */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600"><strong>Name:</strong> John Doe</p>
              <p className="text-gray-600"><strong>Email:</strong> john@example.com</p>
              <p className="text-gray-600"><strong>Company:</strong> TechHire Solutions</p>
            </div>
            <div>
              <p className="text-gray-600"><strong>Designation:</strong> HR Manager</p>
              <p className="text-gray-600"><strong>Location:</strong> Bangalore, India</p>
            </div>
          </div>
        </div>

        {/* Job Listings */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-gray-800">Job Postings</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Post New Job</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((job) => (
              <div key={job} className="border border-gray-200 p-4 rounded-lg hover:shadow-sm">
                <h3 className="text-xl font-medium text-gray-700">Frontend Developer</h3>
                <p className="text-gray-500 text-sm">Location: Remote | Posted: 2 days ago</p>
              </div>
            ))}
          </div>
        </div>

        {/* Applications Section */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Candidate Applications</h2>
          <ul className="divide-y divide-gray-200">
            {[1, 2].map((app) => (
              <li key={app} className="py-4 flex justify-between items-center">
                <div>
                  <p className="font-medium text-gray-700">Ravi Kumar</p>
                  <p className="text-gray-500 text-sm">Applied for: Backend Developer</p>
                </div>
                <button className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600">View Resume</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
