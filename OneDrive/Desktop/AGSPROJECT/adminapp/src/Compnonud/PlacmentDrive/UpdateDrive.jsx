import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../../Apis";  

export default function UpdateDrive() {
  const { companyname } = useParams();
  const navigate = useNavigate();

  const [placement, setPlacement] = useState({
    companyname: "",
    educationalqualification: "",
    yearofpassout: "",
    salary: "",
    skillset: "",
    bond: "",
    registrationlink: ""
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API}/placementregister/${companyname}`)
      .then(res => {
        setPlacement(res.data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to load placement");
        setLoading(false);
      });
  }, [companyname]);

  const handleChange = (e) => {
    setPlacement({
      ...placement,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `${API}/placementregister/${companyname}`,
        { ...placement, companyname }
      );
      toast.success("Placement Updated Successfully");
      navigate("/drive");
    } catch {
      toast.error("Update failed");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-lg">
        Loading...
      </div>
    );
  }

  return (
    <main className="mt-[120px] flex justify-center">
      <div className="w-[420px] bg-white shadow-xl rounded-xl border p-6">

        <h2 className="text-xl font-bold text-center text-gray-800 mb-5">
          Update Placement
        </h2>

        <form onSubmit={handleUpdate} className="space-y-3">

          {/* Company (readonly) */}
          <input
            value={placement.companyname}
            disabled
            className="w-full px-3 py-2 border rounded bg-gray-100 text-gray-600"
          />

          <input
            name="educationalqualification"
            value={placement.educationalqualification}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Educational Qualification"
          />

          <input
            name="yearofpassout"
            value={placement.yearofpassout}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Year of Passout"
          />

          <input
            name="salary"
            value={placement.salary}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Salary"
          />

          <input
            name="skillset"
            value={placement.skillset}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Skill Set"
          />

          <input
            name="bond"
            value={placement.bond}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Bond"
          />

          <input
            name="registrationlink"
            value={placement.registrationlink}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Registration Link"
          />

          <button
            type="submit"
            className="w-full mt-3 bg-gradient-to-r from-green-500 to-emerald-600
                       text-white py-2 rounded hover:scale-105 transition shadow"
          >
            Update Drive
          </button>

        </form>
      </div>
    </main>
  );
}