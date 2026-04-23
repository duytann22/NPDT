import axiosInstance from "@/lib/axiosInstance";

export const uploadSingleFile = async (file, onUploadProgress) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await axiosInstance.post("/upload/single", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress: (progressEvent) => {
      if (onUploadProgress) {
        const percent = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onUploadProgress(percent);
      }
    },
  });

  return res.data; // { file: 'url-file-upload' }
};