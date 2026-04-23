import axiosInstance from "../lib/axiosInstance";

export const getBrands = async () => {

  const res = await axiosInstance.get("/brands");

  return res.data;

};  