import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../../Apis";  // ✅ IMPORT API URL

export default function UpdateOffOnline() {
  const { sno } = useParams();   // ✅ using sno
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    category: "",
    courseName: "",
    date: "",
    time: "",
    facultyname: "",
    meetingLink: ""
  });

  // Fetch existing record
  useEffect(() => {
    axios
      .get(`${API}/offline/${sno}`)   
      .then((res) => setFormData(res.data))
      .catch(() => toast.error("Failed to load data"));
  }, [sno]);   // ✅ FIXED

  // Handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Update submit
  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .put(`${API}/offline/${sno}`, formData) // ✅ sno
      .then(() => {
        toast.success("Updated successfully");
        navigate("/off&online");
      })
      .catch(() => toast.error("Update failed"));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg">

        <h2 className="text-xl font-semibold text-center mb-6 text-blue-600">
          Update Class Details
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Category */}
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          >
            <option value="">Select Category</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
          </select>

          {/* Course Name */}
          <input
            type="text"
            name="courseName"
            value={formData.courseName}
            onChange={handleChange}
            placeholder="Course Name"
            required
            className="w-full p-2 border rounded"
          />

          {/* Date */}
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />

          {/* Time */}
          <input
            type="text"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />

          {/* Faculty Name */}
          <input
            type="text"
            name="facultyname"
            value={formData.facultyname}
            onChange={handleChange}
            placeholder="Faculty Name / LINK FOR ONLINE"
            required
            className="w-full p-2 border rounded"
          />

         

          {/* Buttons */}
          <div className="flex justify-between pt-4">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Update
            </button>

            <button
              type="button"
              onClick={() => navigate("/off&online")}
              className="px-6 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}