import axiosInstance from './axiosInstance';

const API_URL = '/visits';

export const getVisits = () => axiosInstance.get(API_URL);
export const getVisitsByPatient = (patientId) => axiosInstance.get(`${API_URL}/patient/${patientId}`);
export const getVisitsByDoctor = (doctorId) => axiosInstance.get(`${API_URL}/doctor/${doctorId}`);
export const createVisit = (data) => axiosInstance.post(API_URL, data);
export const updateVisit = (id, data) => axiosInstance.put(`${API_URL}/${id}`, data);
export const deleteVisit = (id) => axiosInstance.delete(`${API_URL}/${id}`);
