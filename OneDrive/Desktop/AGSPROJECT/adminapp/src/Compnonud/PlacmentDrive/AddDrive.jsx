import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import API from "../../Apis";

function AddDrive() {
  const navigate = useNavigate();
  const [placement, setPlacement] = useState({
    companyname: "",
    educationalqualification: "",
    yearofpassout: "",
    salary: "",
    skillset: "",
    bond: "",
    registrationlink: "",
  });

  const handleChange = (e) => {
    setPlacement({ ...placement, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/placementregister`, placement);
      toast.success("Placement Added Successfully!");
      navigate("/drive");
    } catch (err) {
      console.error(err);
      toast.error("Failed to add placement!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-sm mx-auto">
        <div className="bg-white rounded-xl shadow-xl p-6">
          <h3 className="text-xl font-bold text-center text-gray-900 mb-6">
            Add Drive
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Company Name */}
            <input
              type="text"
              name="companyname"
              placeholder="Company Name"
              value={placement.companyname}
              onChange={handleChange}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              required
            />

            {/* Educational Qualification */}
            <input
              type="text"
              name="educationalqualification"
              placeholder="Educational Qualification"
              value={placement.educationalqualification}
              onChange={handleChange}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              required
            />

            {/* Year of Passout */}
            <input
              type="text"
              name="yearofpassout"
              placeholder="Year of Passout"
              value={placement.yearofpassout}
              onChange={handleChange}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              required
            />

            {/* Salary */}
            <input
              type="text"
              name="salary"
              placeholder="Salary"
              value={placement.salary}
              onChange={handleChange}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              required
            />

            {/* Skillset */}
            <input
              type="text"
              name="skillset"
              placeholder="Skillset"
              value={placement.skillset}
              onChange={handleChange}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              required
            />

            {/* Bond */}
            <input
              type="text"
              name="bond"
              placeholder="Bond"
              value={placement.bond}
              onChange={handleChange}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              required
            />

            {/* Registration Link */}
            <input
              type="text"
              name="registrationlink"
              placeholder="Registration Link"
              value={placement.registrationlink}
              onChange={handleChange}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              required
            />

            {/* Submit Button */}
            <div className="flex justify-between items-center">
              <button
                type="submit"
                className="bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-all"
              >
                Add Drive
              </button>
              <Link
                to="/drive"
                className="bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-all"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddDrive;