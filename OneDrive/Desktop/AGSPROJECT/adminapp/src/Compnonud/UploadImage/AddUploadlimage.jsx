import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import API from "../../Apis";

export default function AddUploadlimage() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const uploadImage = async () => {
    if (!file) {
      toast.warn("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("file", file); // MUST match backend param

    try {
      const res = await axios.post(
        `${API}/image/upload-file`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      toast.success("Uploaded Successfully: " + res.data.imagename);
      setFile(null);

      // Optional auto-back
       navigate("/upload");
    } catch (err) {
      console.error(err);
      toast.error("Upload Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-sm">

        <h3 className="text-xl font-bold text-center text-gray-900 mb-6">
          Upload Image
        </h3>

        <div className="space-y-4">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
          />

          {/* Buttons Row */}
          <div className="flex justify-between items-center mt-4">
            <button
              onClick={() => navigate("/upload")}
              className="px-4 py-2 rounded bg-gray-600 text-white text-sm
                         hover:bg-gray-700 transition"
            >
              ⬅ Back
            </button>

            <button
              onClick={uploadImage}
              className="px-6 py-2.5 rounded bg-blue-600 text-white text-sm
                         hover:bg-blue-700 transition shadow"
            >
              Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}