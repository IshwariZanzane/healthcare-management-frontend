import axiosInstance from './axiosInstance';

const API_URL = '/patients';

export const getPatients = () => {
    return axiosInstance.get(API_URL);
};

export const createPatient = (patient) => { 
    return axiosInstance.post(API_URL, patient);    
}

export const getPatientById = (patientId) => {
    return axiosInstance.get(`${API_URL}/${patientId}`);
}

export const updatePatient = (patientId, patient) => {
    return axiosInstance.put(`${API_URL}/${patientId}`, patient);
}

export const deletePatient = (patientId) => {
    return axiosInstance.delete(`${API_URL}/${patientId}`);
}