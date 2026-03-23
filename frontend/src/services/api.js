import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",  
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token"); 
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const registerUser  = (data)       => API.post("/auth/register", data);
export const loginUser     = (data)       => API.post("/auth/login", data);
export const getAllTasks    = (params)     => API.get("/tasks", { params });
export const getSingleTask = (id)         => API.get(`/tasks/${id}`);
export const createTask    = (data)       => API.post("/tasks", data);
export const updateTask    = (id, data)   => API.put(`/tasks/${id}`, data);
export const deleteTask    = (id)         => API.delete(`/tasks/${id}`);

export default API;