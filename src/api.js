import axios from "axios";
import Cookies from "js-cookie";

// const API_URL = "http://localhost:4000/api"; 
const API_URL = "https://fundtec-inventory-management-system.onrender.com/api"; // backend URL

function getAuth() {
  const token = Cookies.get("authToken");
  if (!token) return null;
  const [username, password] = atob(token).split(":");
  return { username, password };
}

export async function getProducts() {
  return axios.get(`${API_URL}/products`, { auth: getAuth() }).then(r => r.data);
}

export async function getBatches(productId) {
  return axios.get(`${API_URL}/batches/${productId}`, { auth: getAuth() }).then(r => r.data);
}

export async function getSales(productId) {
  return axios.get(`${API_URL}/sales/${productId}`, { auth: getAuth() }).then(r => r.data);
}

export async function createEvent(event) {
  return axios.post(`${API_URL}/events`, event, { auth: getAuth() }).then(r => r.data);
}

export function setAuth(user, pass) {
  const token = btoa(`${user}:${pass}`);
  Cookies.set("authToken", token, { expires: 7 }); // keep for 7 days
}

export function clearAuth() {
  Cookies.remove("authToken");
}
