import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'https://2fah4ly7ij.execute-api.us-east-1.amazonaws.com/prod',
});

export default axiosClient;
