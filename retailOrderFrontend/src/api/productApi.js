import axiosInstance from "../utils/axiosInstance";

export const getAllProducts = () => {
  return axiosInstance.get("/products");
};

export const getProductsByCategory = (category) => {
  return axiosInstance.get(`/products/category/${category}`);
};

export const getProductsByBrand = (brand) => {
  return axiosInstance.get(`/products/brand/${brand}`);
};