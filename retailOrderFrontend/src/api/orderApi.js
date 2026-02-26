import axiosInstance from "../utils/axiosInstance";

export const placeOrder = () => {
  return axiosInstance.post("/orders/place");
};

export const getOrderHistory = () => {
  return axiosInstance.get("/orders");
};