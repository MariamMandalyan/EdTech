import axios from 'axios';
import Keys from '../key';

export const setApiAuthorizationHeader = (token: string) => {
  mainApi.defaults.headers.common.Authorization = token
    ? `Bearer ${token}`
    : null;
};

const mainApi = axios.create({
  baseURL: Keys.API_URL,
  headers: {
    'Content-Type': 'application/json'
  },
});

export default mainApi;