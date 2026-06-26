import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api"
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Appointment APIs
export const getSlots = (date) =>
  api.get(`/appointments/slots?date=${date}`);

export const bookAppointment = (data) =>
  api.post("/appointments", data);

export const getMyAppointments = () =>
  api.get("/appointments/my");

export const cancelAppointment = (id) =>
  api.delete(`/appointments/${id}`);

export const getDoctors = () => api.get("/users/doctors");

export const getDoctorAppointments = () =>
  api.get("/appointments/doctor");

export const markAppointmentCompleted = (id) => 
  api.put(`/appointments/complete/${id}`);

export const getAllUsers = () => 
  api.get("/users/all");

export const getAllAppointments = () => 
  api.get("/appointments/all");
export default api;
