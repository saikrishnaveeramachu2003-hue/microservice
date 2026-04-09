import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import API from "../../Apis";

export default function Slideimage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  const uploadImage = () => {
    if (!file) {
      toast.warn("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    axios
      .post(`${API}/slider`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => {
        toast.success("Uploaded Successfully: " + res.data.image);
        setFile(null);
        setPreview(null);

        
         navigate("/addimage");
      })
      .catch(() => toast.error("Upload Failed"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="relative w-full max-w-md">
        <div className="absolute -inset-1 bg-gray-300 rounded-2xl blur opacity-40"></div>

        <div className="relative bg-white rounded-2xl shadow-2xl p-8 border">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-2">
            Slider Upload
          </h3>
          <p className="text-center text-gray-500 mb-6 text-sm">
            Add new banner images
          </p>

          {preview && (
            <div className="mb-5 flex justify-center">
              <img
                src={preview}
                alt="preview"
                className="w-52 h-32 object-cover rounded-xl shadow ring-2 ring-gray-200 transition-transform duration-300 hover:scale-105"
              />
            </div>
          )}

          <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-8 cursor-pointer text-gray-600 hover:bg-gray-50 transition group">
            <span className="text-lg group-hover:scale-110 transition">📁</span>
            <span className="text-sm mt-2">Click or Drag to Upload</span>
            <span className="text-xs text-gray-400 mt-1">JPG, PNG, WEBP</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files[0];
                setFile(f);
                setPreview(URL.createObjectURL(f));
              }}
            />
          </label>

          {/* Buttons */}
          <div className="flex justify-between items-center mt-6">
            <button
              onClick={() => navigate("/addimage")}   // ✅ FIXED
              className="px-5 py-2 rounded-lg bg-gray-600 text-white
                         hover:bg-gray-700 transition"
            >
              ⬅ Back
            </button>

            <button
              onClick={uploadImage}
              className="py-3 px-8 rounded-full font-semibold text-white
                         bg-green-600 hover:bg-green-700
                         shadow-md hover:shadow-lg transition-all duration-300"
            >
              Upload Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}