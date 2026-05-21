import api from './api';

export const appointments = {
  create: (payload) => api.post('/appointments', payload).then((r) => r.data),
  mine: () => api.get('/appointments/me').then((r) => r.data),
  all: () => api.get('/appointments').then((r) => r.data),
  updateStatus: (id, status) => api.patch(`/appointments/${id}/status`, { status }).then((r) => r.data),
  bookedSlots: (date) => api.get(`/appointments/slots?date=${date}`).then((r) => r.data),
};

export const payments = {
  createOrder: (appointmentId) => api.post('/payments/order', { appointmentId }).then((r) => r.data),
  verify: (payload) => api.post('/payments/verify', payload).then((r) => r.data),
  mine: () => api.get('/payments/me').then((r) => r.data),
};

export const tickets = {
  create: (formData) =>
    api.post('/tickets', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),
  mine: () => api.get('/tickets/me').then((r) => r.data),
  all: () => api.get('/tickets').then((r) => r.data),
  update: (id, payload) => api.patch(`/tickets/${id}`, payload).then((r) => r.data),
  respond: (id, message) => api.post(`/tickets/${id}/response`, { message }).then((r) => r.data),
};

export const admin = {
  stats: () => api.get('/admin/stats').then((r) => r.data),
  users: () => api.get('/admin/users').then((r) => r.data),
};

export const notifications = {
  mine: () => api.get('/notifications').then((r) => r.data),
  markRead: (id) => api.patch(`/notifications/${id}/read`).then((r) => r.data),
  markAllRead: () => api.patch('/notifications/read-all').then((r) => r.data),
};

export const googleApi = {
  connectUrl: () => api.get('/google/connect').then((r) => r.data),
  status: () => api.get('/google/status').then((r) => r.data),
};

export const profile = {
  update: (formData) =>
    api.patch('/auth/profile', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),
};

export const chat = {
  send: (message) => api.post('/chat', { message }).then((r) => r.data),
  clear: () => api.delete('/chat/session').then((r) => r.data),
};
