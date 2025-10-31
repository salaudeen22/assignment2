import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Experience APIs
export const getExperiences = async () => {
  const response = await api.get('/experiences');
  return response.data;
};

export const getExperienceById = async (id) => {
  const response = await api.get(`/experiences/${id}`);
  return response.data;
};

// Booking APIs
export const createBooking = async (bookingData) => {
  const response = await api.post('/bookings', bookingData);
  return response.data;
};

export const getBookingByRefId = async (refId) => {
  const response = await api.get(`/bookings/${refId}`);
  return response.data;
};

// Promo Code APIs
export const validatePromoCode = async (code, amount) => {
  const response = await api.post('/promo/validate', { code, amount });
  return response.data;
};

export default api;
