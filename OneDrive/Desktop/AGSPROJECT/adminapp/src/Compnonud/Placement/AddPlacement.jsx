import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom"; 
import API from "../../Apis";

function AddPlacement() {
  const [rid, setRid] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [simage, setSimage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("rid", rid);
    formData.append("name", name);
    formData.append("role", role);
    formData.append("company", company);
    formData.append("simage", simage);

    try {
      await axios.post(`${API}/placement`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Placement added successfully!");
      navigate("/placement");
    } catch (error) {
      console.error(error);
      toast.error("Upload failed!");
    }
  };

  return (
    <main className="mt-[120px] flex justify-center">

      <div className="w-[420px] bg-white rounded-xl shadow-xl border p-6">

        <h3 className="text-xl font-bold text-center text-gray-800 mb-6">
          Add Placement
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="number"
            placeholder="Roll ID"
            value={rid}
            onChange={(e) => setRid(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="text"
            placeholder="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="text"
            placeholder="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="file"
            onChange={(e) => setSimage(e.target.files[0])}
            className="w-full border rounded-lg p-2"
            required
          />

          <div className="flex justify-between pt-3">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
            >
              Submit
            </button>

            <Link
              to="/placement"
              className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 transition"
            >
              Cancel
            </Link>
          </div>

        </form>
      </div>
    </main>
  );
}

export default AddPlacement;