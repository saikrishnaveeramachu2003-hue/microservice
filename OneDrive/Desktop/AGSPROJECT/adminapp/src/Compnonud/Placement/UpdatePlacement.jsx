import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../../Apis";  

function UpdatePlacement() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [placement, setPlacement] = useState({
    rid: "",
    name: "",
    role: "",
    company: "",
    simage: ""
  });

  const [newImage, setNewImage] = useState(null);

  // Load existing data
  useEffect(() => {
    axios
      .get(`${API}/placement/${id}`)
      .then((res) => setPlacement(res.data))
      .catch(() => toast.error("Failed to load data"));
  }, [id]);

  // Handle text input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPlacement({ ...placement, [name]: value });
  };

  // Submit update
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("rid", placement.rid);
    formData.append("name", placement.name);
    formData.append("role", placement.role);
    formData.append("company", placement.company);

    if (newImage) {
      formData.append("simage", newImage);
    }

    axios
      .put(`${API}/placement/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })
      .then(() => {
        toast.success("Placement Updated Successfully");
        navigate("/placement");
      })
      .catch(() => toast.error("Update failed"));
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <h2 className="text-2xl font-semibold text-center text-blue-700 mb-6">
        Update Placement
      </h2>

      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="rid"
            value={placement.rid}
            onChange={handleChange}
            placeholder="Roll Number"
            className="w-full border px-4 py-2 rounded"
          />

          <input
            type="text"
            name="name"
            value={placement.name}
            onChange={handleChange}
            placeholder="Student Name"
            className="w-full border px-4 py-2 rounded"
          />

          <input
            type="text"
            name="role"
            value={placement.role}
            onChange={handleChange}
            placeholder="Role"
            className="w-full border px-4 py-2 rounded"
          />

          <input
            type="text"
            name="company"
            value={placement.company}
            onChange={handleChange}
            placeholder="Company"
            className="w-full border px-4 py-2 rounded"
          />

          <input
            type="file"
            onChange={(e) => setNewImage(e.target.files[0])}
            className="w-full border px-4 py-2 rounded"
          />

          {placement.simage && (
            <div className="flex justify-center">
              <img
                src={`${API}/placement/image/${placement.simage}`}
                alt="preview"
                className="w-24 h-24 object-cover rounded shadow"
              />
            </div>
          )}

          <div className="flex justify-between pt-4">
            <button className="bg-blue-600 text-white px-6 py-2 rounded">
              Update
            </button>

            <Link
              to="/placement"
              className="bg-gray-500 text-white px-6 py-2 rounded"
            >
              Cancel
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}

export default UpdatePlacement;