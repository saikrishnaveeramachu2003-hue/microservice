import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import API from "../../Apis";

function Faculty() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("role", role);
    formData.append("image", image);

    try {
      await axios.post(`${API}/faculty`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Faculty added successfully!");
      navigate("/faculty");
    } catch (error) {
      console.error(error);
      toast.error("Upload failed!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-8">

        {/* Header */}
        <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
          Add Faculty
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Faculty Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Faculty Name
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                         outline-none transition-all"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Role */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Role
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                         outline-none transition-all"
              placeholder="Enter role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Image
            </label>
            <input
              type="file"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                         file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0
                         file:text-sm file:font-semibold file:bg-blue-50
                         file:text-blue-700 hover:file:bg-blue-100 transition-all"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              required
            />
          </div>

          {/* Actions */}
          <div className="flex justify-between items-center pt-4">
            <button
              type="button"
              onClick={() => navigate("/faculty")}
              className="px-5 py-2 rounded-lg bg-gray-600 text-white
                         hover:bg-gray-700 transition"
            >
              ⬅ Back
            </button>

            <button
              type="submit"
             
              className="bg-blue-600 text-white py-3 px-8 rounded-lg
                         font-semibold text-lg hover:bg-blue-700
                         focus:ring-4 focus:ring-blue-200 focus:outline-none
                         transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Faculty;