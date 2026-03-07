import axios from 'axios';

const API_URL = 'https://backend-f3vo.onrender.com/api';

const api = axios.create({
  baseURL: API_URL,
});

export default api;
export { API_URL };
