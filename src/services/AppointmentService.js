import axiosInstance from './axiosInstance';

const API_URL = '/appointments';

export const getAppointments = () => axiosInstance.get(API_URL);
export const getAppointmentsByDoctor = (doctorId) => axiosInstance.get(`${API_URL}/doctor/${doctorId}`);
export const getAppointmentsByPatient = (patientId) => axiosInstance.get(`${API_URL}/patient/${patientId}`);
export const createAppointment = (data) => axiosInstance.post(API_URL, data);
export const updateAppointment = (id, data) => axiosInstance.put(`${API_URL}/${id}`, data);
export const deleteAppointment = (id) => axiosInstance.delete(`${API_URL}/${id}`);
