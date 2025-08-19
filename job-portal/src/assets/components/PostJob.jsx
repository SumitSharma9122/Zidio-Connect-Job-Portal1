import React, { useState } from "react";
import axios from "axios";

const PostJob = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    companyName: "",
    postedBy: 1 // assume user ID = 1 (you'll make it dynamic later)
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/jobs", formData);
      alert("Job posted successfully!");
      setFormData({
        title: "",
        description: "",
        location: "",
        companyName: "",
        postedBy: 1
      });
    } catch (error) {
      alert("Error posting job");
      console.error(error);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 border shadow rounded">
      <h2 className="text-xl font-bold mb-4">Post a New Job</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input type="text" name="title" placeholder="Job Title" value={formData.title} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
        <textarea name="description" placeholder="Job Description" value={formData.description} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
        <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
        <input type="text" name="companyName" placeholder="Company Name" value={formData.companyName} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Post Job</button>
      </form>
    </div>
  );
};

export default PostJob;
