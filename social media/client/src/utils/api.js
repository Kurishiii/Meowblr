import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  verify: () => api.get('/auth/verify'),
  refresh: () => api.post('/auth/refresh'),
};

// Users API
export const usersAPI = {
  getMe: () => api.get('/users/me'),
  getByUsername: (username) => api.get(`/users/${username}`),
  updateProfile: (data) => api.put('/users/profile', data),
  updateCustomization: (data) => api.put('/users/customize', data),
  search: (query, params = {}) => api.get('/users/search', { params: { q: query, ...params } }),
  browse: (params = {}) => api.get('/users/browse', { params }),
};

// Friends API
export const friendsAPI = {
  sendRequest: (userId) => api.post(`/friends/request/${userId}`),
  getPending: () => api.get('/friends/requests/pending'),
  getSent: () => api.get('/friends/requests/sent'),
  accept: (requestId) => api.post(`/friends/accept/${requestId}`),
  decline: (requestId) => api.post(`/friends/decline/${requestId}`),
  remove: (friendId) => api.delete(`/friends/remove/${friendId}`),
  getList: (userId) => api.get(`/friends/${userId}/list`),
  checkStatus: (userId) => api.get(`/friends/status/${userId}`),
};

// Posts API
export const postsAPI = {
  create: (data) => api.post('/posts', data),
  get: (postId) => api.get(`/posts/${postId}`),
  update: (postId, data) => api.put(`/posts/${postId}`, data),
  delete: (postId) => api.delete(`/posts/${postId}`),
  like: (postId) => api.post(`/posts/${postId}/like`),
  comment: (postId, content) => api.post(`/posts/${postId}/comment`, { content }),
  deleteComment: (postId, commentId) => api.delete(`/posts/${postId}/comment/${commentId}`),
  getFeed: (params = {}) => api.get('/posts/feed', { params }),
  getUserPosts: (userId, params = {}) => api.get(`/posts/user/${userId}`, { params }),
  getExplore: (params = {}) => api.get('/posts/explore', { params }),
};

// Upload API
export const uploadAPI = {
  profilePic: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/upload/profile-pic', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  background: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/upload/background', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  cursor: (file) => {
    const formData = new FormData();
    formData.append('cursor', file);
    return api.post('/upload/cursor', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  music: (file) => {
    const formData = new FormData();
    formData.append('audio', file);
    return api.post('/upload/music', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  cursorTrail: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/upload/cursor-trail', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  postImages: (files) => {
    const formData = new FormData();
    files.forEach((file) => formData.append('images', file));
    return api.post('/upload/post-images', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default api;
