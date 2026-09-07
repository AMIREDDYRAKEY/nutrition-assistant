import axios from 'axios';

const getBaseURL = () => {
  if (import.meta.env.VITE_API_URL) return import.meta.env.VITE_API_URL;
  if (import.meta.env.DEV) return '/api';
  return 'https://nutrition-assistant-sbu9.onrender.com/api';
};

const API = axios.create({ baseURL: getBaseURL() });

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('nutriguide_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const isAuthRoute = err.config?.url?.includes('/auth/login') || err.config?.url?.includes('/auth/register');
    if (err.response?.status === 401 && !isAuthRoute) {
      localStorage.removeItem('nutriguide_token');
      localStorage.removeItem('nutriguide_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const getProfile = () => API.get('/auth/profile');
export const updateProfile = (data) => API.put('/auth/profile', data);

// Foods
export const searchFoods = (params) => {
  let queryParams = {};
  if (typeof params === 'string') {
    queryParams = { search: params };
  } else if (params) {
    queryParams = {
      search: params.query || params.search || '',
      category: params.category || undefined,
      page: params.page || 1,
      limit: params.limit || 20,
    };
  }
  return API.get('/foods', { params: queryParams });
};
export const getFoodById = (id) => API.get(`/foods/${id}`);

// Meals
export const getMealLogs = (params) => API.get('/meals', { params });
export const addMealLog = (data) => API.post('/meals', data);
export const deleteMealItem = (itemId) => API.delete(`/meals/item/${itemId}`);
export const updateWater = (data) => API.post('/meals/water', data);

// Meal Plans
export const getMealPlans = () => API.get('/mealplans');
export const getActiveMealPlan = () => API.get('/mealplans/active');
export const createMealPlan = (data) => API.post('/mealplans', data);
export const updateMealPlan = (id, data) => API.put(`/mealplans/${id}`, data);
export const deleteMealPlan = (id) => API.delete(`/mealplans/${id}`);

// Dashboard
export const getDashboard = () => API.get('/dashboard');

// Suggestions
export const getSuggestions = () => API.get('/suggestions');
export const generateSuggestions = () => API.post('/suggestions/generate');

export default API;
