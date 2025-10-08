// src/api.js
import axios from "axios";

// ===== Base Configuration =====
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// ===== Automatically Attach JWT Token =====
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// ===== AUTH =====
export const signup = (data) => API.post("/auth/signup", data);
export const login = (data) => API.post("/auth/login", data);

// ===== USERS / PREFERENCES =====
// ✅ Save or update preferences (authenticated user)
export const savePreferences = (email, data) =>
  API.post(`/users/preferences/${email}`, data);

// ✅ Get preferences by email
export const getPreferences = (email) => API.get(`/users/preferences/${email}`);

// ===== RECOMMENDATIONS =====
export const getRecommendations = (email) =>
  API.get(`/recommendations/${email}`);

// ===== FEEDBACK =====
export const submitFeedback = (data) => API.post("/feedback", data);

// ===== MOOD =====
export const saveMood = (userId, data) => API.post(`/mood/${userId}`, data);

// ===== GROUPS =====
export const createGroup = (data) => API.post("/groupsync", data);
export const getGroup = (id) => API.get(`/groupsync/${id}`);

// ===== ADMIN (role = admin only) =====
export const updateAlgorithmConfig = (data) =>
  API.put("/admin/algorithm/config", data);

export const reindexContent = (data) =>
  API.post("/admin/content/reindex", data);

// ===== CHAT =====
export const sendMessage = (message) =>
  API.post("/chat", { message }).then((res) => res.data);

// ===== TMDB SEARCH =====
export const searchMovies = async (query) => {
  const res = await fetch(
    `http://localhost:5000/api/tmdb?q=${encodeURIComponent(query)}`
  );
  return res.json();
};

// ===== Utility: Handle API errors globally =====
API.interceptors.response.use(
  (res) => res,
  (error) => {
    console.error("❌ API Error:", error.response?.data || error.message);
    const status = error?.response?.status;
    if (status === 401 || status === 403) {
      try {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      } catch {}
      if (typeof window !== "undefined") {
        const currentPath = window.location?.pathname || "";
        if (!currentPath.startsWith("/login") && !currentPath.startsWith("/signup")) {
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

export default API;
