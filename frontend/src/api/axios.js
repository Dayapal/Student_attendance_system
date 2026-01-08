import axios from "axios";

const BASE_URL =
  import.meta.env.DEV
    ? "http://localhost:5000/api"
    : "https://student-attendance-system-4rtg.onrender.com/api";

console.log("USING API BASE URL:", BASE_URL);

const API = axios.create({
  baseURL: BASE_URL,
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
