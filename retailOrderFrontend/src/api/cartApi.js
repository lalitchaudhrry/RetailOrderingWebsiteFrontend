import axiosInstance from "../utils/axiosInstance";

export const getCart = () => {
  return axiosInstance.get("/cart");
};

export const addToCart = (data) => {
  return axiosInstance.post("/cart/add", data);
};

export const updateCartQty = (data) => {
  return axiosInstance.put("/cart/update", data);
};

export const removeCartItem = (productId) => {
  return axiosInstance.delete(`/cart/remove/${productId}`);
};