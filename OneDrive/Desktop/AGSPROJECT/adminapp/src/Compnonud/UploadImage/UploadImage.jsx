import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import API from "../../Apis";

export default function UploadImage() {
  const [images, setImages] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;
  const navigate = useNavigate();

  const getImages = async () => {
    try {
      const res = await axios.get(`${API}/image`);
      setImages(res.data);
    } catch {
      toast.error("No images found");
    }
  };

  useEffect(() => {
    getImages();
  }, []);

  const deleteImage = async (id) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;
    try {
      await axios.delete(`${API}/image/${id}`);
      toast.success("Image deleted successfully");
      getImages();
    } catch {
      toast.error("Delete failed");
    }
  };

  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  const currentRows = images.slice(firstIndex, lastIndex);
  const totalPages = Math.max(1, Math.ceil(images.length / rowsPerPage));

  return (
    <main className="mt-[120px] ml-[250px] flex justify-center">
  <div className="w-full max-w-5xl px-4">
    <div className="w-full bg-white shadow-xl rounded-xl border mt-4">


          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b">
            {/* Back */}
            <button
              onClick={() => navigate("/home")}
              className="px-4 py-2 rounded-full bg-gray-600 text-white
                         hover:bg-gray-700 transition"
            >
              ⬅ Back
            </button>

            <h1 className="text-lg font-semibold text-gray-700">
              Uploaded Images
            </h1>

            <Link
              to="/uploadimage"
              className="relative inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold
                         text-white rounded-full bg-gradient-to-r from-blue-500 to-indigo-600
                         shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <span className="absolute inset-0 rounded-full bg-white/10 blur-sm"></span>
              <span className="relative">➕ Add Image</span>
            </Link>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-600 to-indigo-700 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 text-white text-sm">S.No</th>
                  <th className="px-4 py-3 text-white text-sm">Preview</th>
                  <th className="px-4 py-3 text-white text-sm">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {currentRows.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center py-6 text-gray-500">
                      No images found
                    </td>
                  </tr>
                ) : (
                  currentRows.map((img, index) => (
                    <tr key={img.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">
                        {firstIndex + index + 1}
                      </td>

                      <td className="px-4 py-3">
                        <img
                          src={`http://localhost:5700/image/view/${img.imagename}`}
                          alt={img.imagename}
                          className="w-20 h-20 object-cover rounded-lg mx-auto
                                     transition-transform duration-300
                                     hover:scale-125 cursor-pointer shadow"
                        />
                      </td>

                      <td className="px-4 py-3">
                        <button
                          onClick={() => deleteImage(img.id)}
                          className="relative inline-flex items-center px-4 py-1.5 text-xs font-semibold
                                     text-white rounded-full bg-gradient-to-r from-red-500 to-rose-600
                                     shadow hover:shadow-lg hover:scale-105 transition-all duration-300"
                        >
                          <span className="absolute inset-0 rounded-full bg-white/10 blur-sm"></span>
                          <span className="relative">🗑 Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-4 py-4 border-t">
            <button
              onClick={() => setCurrentPage((p) => p - 1)}
              disabled={currentPage === 1}
              className={`px-4 py-1 rounded border ${
                currentPage === 1
                  ? "text-gray-400 cursor-not-allowed"
                  : "hover:bg-gray-100"
              }`}
            >
              Previous
            </button>

            <span className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage((p) => p + 1)}
              disabled={currentPage === totalPages}
              className={`px-4 py-1 rounded border ${
                currentPage === totalPages
                  ? "text-gray-400 cursor-not-allowed"
                  : "hover:bg-gray-100"
              }`}
            >
              Next
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}