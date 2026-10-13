import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:8080',
});

axiosInstance.interceptors.request.use((config)=>{
  const user=localStorage.getItem('hms_user');
  if(user){
    const{token}=JSON.parse(user);
    if(token){
      config.headers.Authorization=`Bearer ${token}`;
    }
  }
  return config;
});

export default axiosInstance;