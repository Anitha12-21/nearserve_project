import axios from "axios";

// Single Axios instance for the whole app. Base URL points at the existing,
// unmodified Spring Boot backend.
const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

// ---------------- Auth ----------------
export const customerRegister = (data) => api.post("/api/customer/register", data);
export const customerLogin = (data) => api.post("/api/customer/login", data);

export const providerRegister = (data, categoryid) =>
  api.post("/api/provider/register", data, {
    params: categoryid ? { categoryid } : undefined,
  });
export const providerLogin = (data) => api.post("/api/provider/login", data);

export const adminLogin = (data) => api.post("/api/admin/login", data);

// ---------------- Categories ----------------
export const getCategories = () => api.get("/api/categories");
export const addCategory = (data) => api.post("/api/categories", data);
export const updateCategory = (id, data) => api.put(`/api/categories/${id}`, data);
export const deleteCategory = (id) => api.delete(`/api/categories/${id}`);

// ---------------- Providers ----------------
export const getProvidersByCategory = (categoryid) =>
  api.get(`/api/providers/category/${categoryid}`);
export const getAllProviders = () => api.get("/api/providers");
export const getPendingProviders = () => api.get("/api/providers/pending");
export const approveProvider = (id) => api.put(`/api/providers/${id}/approve`);
export const rejectProvider = (id) => api.put(`/api/providers/${id}/reject`);

// ---------------- Bookings ----------------
export const createBooking = (data) => api.post("/api/bookings", data);
export const getBookingsByCustomer = (custid) =>
  api.get(`/api/bookings/customer/${custid}`);
export const getBookingsByProvider = (providerid) =>
  api.get(`/api/bookings/provider/${providerid}`);
export const getAllBookings = () => api.get("/api/bookings");
export const getPendingBookings = () => api.get("/api/bookings/pending");
export const getCompletedBookings = () => api.get("/api/bookings/completed");
export const getCancelledBookings = () => api.get("/api/bookings/cancelled");
export const getBookingById = (id) => api.get(`/api/bookings/${id}`);
export const completeBooking = (id) => api.put(`/api/bookings/${id}/complete`);
export const cancelBooking = (id) => api.put(`/api/bookings/${id}/cancel`);
export const deleteBooking = (id) => api.delete(`/api/bookings/${id}`);
export const acceptBooking = (id) => api.put(`/api/bookings/${id}/accept`);
export const providerRejectBooking = (id) => api.put(`/api/bookings/${id}/reject`);

// ---------------- Customers (admin) ----------------
export const getAllCustomers = () => api.get("/api/customers");
export const getCustomerById = (id) => api.get(`/api/customers/${id}`);
export const deleteCustomer = (id) => api.delete(`/api/customers/${id}`);

// ---------------- Ratings ----------------
export const addRating = (data) => api.post("/api/ratings", data);

export default api;
