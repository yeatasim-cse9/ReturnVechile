const API_BASE_URL = "http://localhost:5000/api";

// Get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem("token");
};

// Create headers with auth token
const createAuthHeaders = () => {
  const token = getAuthToken();
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Generic API call function
const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: createAuthHeaders(),
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

// Auth API calls
export const authAPI = {
  register: (userData) =>
    apiCall("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    }),

  login: (credentials) =>
    apiCall("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),

  getCurrentUser: () => apiCall("/auth/me"),

  updateProfile: (profileData) =>
    apiCall("/auth/profile", {
      method: "PUT",
      body: JSON.stringify(profileData),
    }),
};

// Vehicle API calls
export const vehicleAPI = {
  getAllVehicles: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/vehicles?${queryString}`);
  },

  getVehicleById: (id) => apiCall(`/vehicles/${id}`),

  createVehicle: (vehicleData) =>
    apiCall("/vehicles", {
      method: "POST",
      body: JSON.stringify(vehicleData),
    }),

  getDriverVehicles: () => apiCall("/vehicles/driver/my-vehicles"),

  updateVehicle: (id, vehicleData) =>
    apiCall(`/vehicles/${id}`, {
      method: "PUT",
      body: JSON.stringify(vehicleData),
    }),

  deleteVehicle: (id) =>
    apiCall(`/vehicles/${id}`, {
      method: "DELETE",
    }),
};

// Booking API calls
export const bookingAPI = {
  createBooking: (bookingData) =>
    apiCall("/bookings", {
      method: "POST",
      body: JSON.stringify(bookingData),
    }),

  getUserBookings: (status) => {
    const queryString = status ? `?status=${status}` : "";
    return apiCall(`/bookings/user/my-bookings${queryString}`);
  },

  getDriverBookings: (status) => {
    const queryString = status ? `?status=${status}` : "";
    return apiCall(`/bookings/driver/my-bookings${queryString}`);
  },

  getBookingById: (id) => apiCall(`/bookings/${id}`),

  updateBookingStatus: (id, status) =>
    apiCall(`/bookings/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    }),

  cancelBooking: (id) =>
    apiCall(`/bookings/${id}/cancel`, {
      method: "PUT",
    }),

  getAllBookings: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/bookings?${queryString}`);
  },
};

// Helper functions
export const auth = {
  setToken: (token) => {
    localStorage.setItem("token", token);
  },

  removeToken: () => {
    localStorage.removeItem("token");
  },

  getToken: getAuthToken,

  isAuthenticated: () => {
    return !!getAuthToken();
  },
};
