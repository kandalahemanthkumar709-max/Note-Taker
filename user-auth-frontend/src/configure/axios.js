import axios from  'axios';
const axiosInstance = axios.create({ 
    baseURL : 'http://localhost:3032/api'
});
export default axiosInstance;   