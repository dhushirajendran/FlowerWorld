import axios from "axios";

const API_URL = "http://localhost:5000/api/deliveries"; // adjust if deployed

// ✅ Create a new delivery
export const createDelivery = async (deliveryData) => {
  const res = await axios.post(API_URL, deliveryData);
  return res.data;
};

// ✅ Get all deliveries (Admin)
export const getDeliveries = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// ✅ Get single delivery
export const getDeliveryById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

// ✅ Update delivery
export const updateDelivery = async (id, deliveryData) => {
  const res = await axios.put(`${API_URL}/${id}`, deliveryData);
  return res.data;
};

// ✅ Delete delivery
export const deleteDelivery = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};

export const getAllDeliveries = async () => {
  // Example implementation
  // Replace with your actual API call
  const response = await fetch("http://localhost:5000/api/deliveries");
  return response.json();
};
