import axiosInstance from './axiosInstance';

const API_URL = '/doctors';
export const getDoctors = () => axiosInstance.get(API_URL);
export const getDoctorById = (id) => axiosInstance.get(`${API_URL}/${id}`);
export const createDoctor = (doctor) => axiosInstance.post(API_URL, doctor);
export const updateDoctor = (id, doctor) => axiosInstance.put(`${API_URL}/${id}`, doctor);
export const deleteDoctor = (id) => axiosInstance.delete(`${API_URL}/${id}`);
