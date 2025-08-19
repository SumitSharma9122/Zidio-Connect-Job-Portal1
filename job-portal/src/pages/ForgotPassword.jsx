import React from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  return (
  <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-white to-blue-100 px-4">
      <div className="w-full max-w-md p-8 sm:p-10 bg-white rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-blue-700">Forgot Password</h1>
          <p className="text-gray-600 mt-2">Enter your registered email to reset your password.</p>
        </div>

        {/* Form */}
        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition"
          >
            Send Reset Link
          </button>
        </form>

        {/* Back to login */}
        <div className="mt-6 text-center">
          <Link to="/" className="text-blue-600 hover:underline text-sm font-medium">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
