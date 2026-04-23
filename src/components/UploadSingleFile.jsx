"use client";

import { useState } from "react";
import axios from "axios";

export default function UploadSingleFile({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");

  // Chọn file
  const handleChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setError("");
  };

  // Upload file
  const handleUpload = async () => {
    if (!file) {
      setError("Vui lòng chọn file");
      return;
    }
    try {
      setLoading(true);
      setProgress(0);
      setError("");

      const formData = new FormData();
      formData.append("image", file);

     const res = await axios.post(
  "http://localhost:5000/api/upload/single",
  formData,
  {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    onUploadProgress: (progressEvent) => {
      const percent = Math.round(
        (progressEvent.loaded * 100) / progressEvent.total
      );
      setProgress(percent);
    },
  }
);

     const fileUrl = res.data.file;
      setImageUrl(fileUrl);

      // Gửi tên file về formData
      if (onUploadSuccess) {
        const fileName = res.data.file.split("/").pop();
        onUploadSuccess(fileName);
      }
    } catch (err) {
      setError(err.message || "Upload thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md p-4 border rounded">
      <input type="file" onChange={handleChange} />
      {preview && (
        <img
          src={preview}
          alt="preview"
          className="w-full h-48 object-cover mt-2 rounded"
        />
      )}

      {loading && (
        <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
          <div
            className="bg-blue-600 h-3 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={loading}
        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
      >
        {loading ? `Đang upload ${progress}%` : "Upload"}
      </button>

      {error && <p className="text-red-500 mt-1">{error}</p>}
      {imageUrl && (
        <img
          src={imageUrl}
          alt="Uploaded"
          className="w-full h-48 object-cover mt-2 rounded"
        />
      )}
    </div>
  );
}