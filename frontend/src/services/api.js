import axios from 'axios';

const API = axios.create({
  baseURL: '/api'
});

// Auth Services
export const authService = {
  register: (data) => API.post('/auth/register', data),
  login: (email, password) => API.post('/auth/login', { email, password }),
  getCurrentUser: () => API.get('/auth/me'),
  updateProfile: (data) => API.put('/auth/profile', data),
};

// Plant Services
export const plantService = {
  getAllPlants: (params) => API.get('/plants', { params }),
  getPlantById: (id) => API.get(`/plants/${id}`),
  createPlant: (data) => API.post('/plants', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  updatePlant: (id, data) => API.put(`/plants/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deletePlant: (id) => API.delete(`/plants/${id}`),
  getPlantsByCategory: (category) => API.get(`/plants/category/${category}`),
};

// Service Services
export const serviceService = {
  getAllServices: () => API.get('/services'),
  getServiceById: (id) => API.get(`/services/${id}`),
  createService: (data) => API.post('/services', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  updateService: (id, data) => API.put(`/services/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteService: (id) => API.delete(`/services/${id}`),
};

// Cart Services
export const cartService = {
  getCart: () => API.get('/cart'),
  addToCart: (data) => API.post('/cart/add', data),
  removeFromCart: (data) => API.post('/cart/remove', data),
  updateCart: (data) => API.put('/cart/update', data),
  clearCart: () => API.delete('/cart/clear'),
};

// Order Services
export const orderService = {
  createOrder: (data) => API.post('/orders', data),
  getUserOrders: (params) => API.get('/orders/user/orders', { params }),
  getAllOrders: (params) => API.get('/orders', { params }),
  getOrderById: (id) => API.get(`/orders/user/${id}`),
  updateOrderStatus: (id, data) => API.put(`/orders/status/${id}`, data),
  cancelOrder: (id) => API.put(`/orders/cancel/${id}`),
};

// Booking Services
export const bookingService = {
  createBooking: (data) => API.post('/bookings', data),
  getUserBookings: () => API.get('/bookings/user'),
  getBookingById: (id) => API.get(`/bookings/user/${id}`),
  getAllBookings: (params) => API.get('/bookings', { params }),
  updateBookingStatus: (id, data) => API.put(`/bookings/status/${id}`, data),
  cancelBooking: (id) => API.put(`/bookings/cancel/${id}`),
};

// Review Services
export const reviewService = {
  createReview: (data) => API.post('/reviews', data),
  getPlantReviews: (plantId, params) => API.get(`/reviews/plant/${plantId}`, { params }),
  getUserReviews: () => API.get('/reviews/user'),
  deleteReview: (id) => API.delete(`/reviews/${id}`),
};

// Wishlist Services
export const wishlistService = {
  getWishlist: () => API.get('/wishlist'),
  addToWishlist: (data) => API.post('/wishlist/add', data),
  removeFromWishlist: (data) => API.post('/wishlist/remove', data),
};

// User Services
export const userService = {
  getAllUsers: (params) => API.get('/users', { params }),
  getUserById: (id) => API.get(`/users/${id}`),
  updateUserRole: (id, data) => API.put(`/users/${id}/role`, data),
  deactivateUser: (id) => API.put(`/users/${id}/deactivate`),
  activateUser: (id) => API.put(`/users/${id}/activate`),
  getDashboardStats: () => API.get('/users/stats'),
};

export default API;
