import React from 'react';

const JobBoard = () => {
  const jobs = [
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'TechNova',
      location: 'Bangalore, India',
      salary: '₹8 - ₹12 LPA',
      type: 'Full-time',
    },
    {
      id: 2,
      title: 'Backend Engineer',
      company: 'DataScape',
      location: 'Remote',
      salary: '₹10 - ₹15 LPA',
      type: 'Remote',
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      company: 'Creative Labs',
      location: 'Mumbai, India',
      salary: '₹6 - ₹9 LPA',
      type: 'Hybrid',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800">Explore Jobs</h1>
          <p className="text-gray-600 mt-2">Find your next career opportunity</p>
        </div>

        {/* Job Listings */}
        <div className="space-y-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">{job.title}</h2>
                  <p className="text-gray-600">{job.company}</p>
                  <p className="text-sm text-gray-500">{job.location} • {job.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-indigo-600 font-bold">{job.salary}</p>
                  <button className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-10">
          <button className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900">
            Load More Jobs
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobBoard;
