// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:1337/api", // 🔹 koristi adresu tvog Strapi backenda
// });

// export default API;

// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:1337/api", // 🔹 tvoj Strapi backend
// });

// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// export default API;

import axios from "axios";

// Use environment variable for API URL, fallback to localhost for development
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:1337/api";

const API = axios.create({
  baseURL: API_BASE_URL,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
