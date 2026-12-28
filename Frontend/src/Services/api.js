import axios from "axios";

const api = axios.create({
     //baseURL: `${import.meta.env.VITE_API_URL || import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api`
     baseURL: `${import.meta.env.VITE_BACKEND_URL}`
});
api.interceptors.request.use((c)=>{
    const token = localStorage.getItem('token');
    if(token) c.headers.Authorization = `Bearer ${token}`;
    return c;
});
api.interceptors.response.use((r)=>r, (err) => {
    if(err.response?.status === 401 && localStorage.getItem('token')){
        localStorage.clear();
        window.location.assign('/admin/login');
    }
    return Promise.reject(err);
});
export default api;