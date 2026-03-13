import axios from "axios";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://fakestoreapi.com";

export async function fetchAllProducts() {
  const { data } = await axios.get(`${API_BASE_URL}/products`);
  return data;
}

export async function fetchProductById(id) {
  const { data } = await axios.get(`${API_BASE_URL}/products/${id}`);
  return data;
}
