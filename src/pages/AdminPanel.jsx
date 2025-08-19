import React from 'react';

const AdminPanel = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Admin Panel</h1>
          <p className="text-gray-600 mt-2">Manage users, recruiters, and platform activities.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {[
            { title: 'Total Users', count: 1520 },
            { title: 'Recruiters', count: 120 },
            { title: 'Jobs Posted', count: 320 },
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center">
              <h2 className="text-2xl font-bold text-blue-600">{stat.count}</h2>
              <p className="text-gray-600 mt-1">{stat.title}</p>
            </div>
          ))}
        </div>

        {/* User Management */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">User Management</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border text-sm text-left text-gray-700">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">#</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3].map((user) => (
                  <tr key={user} className="border-t">
                    <td className="p-3">{user}</td>
                    <td className="p-3">User {user}</td>
                    <td className="p-3">user{user}@portal.com</td>
                    <td className="p-3">Student</td>
                    <td className="p-3">
                      <button className="text-blue-600 hover:underline mr-2">Edit</button>
                      <button className="text-red-600 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {['Add Admin', 'Verify Recruiters', 'System Logs'].map((action, i) => (
              <button key={i} className="bg-indigo-600 text-white py-3 px-6 rounded-lg hover:bg-indigo-700">
                {action}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
