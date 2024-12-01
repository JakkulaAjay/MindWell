import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/forums', // Update if backend runs on a different port
});

export const createForum = async (name, description) => {
  return await API.post('/create', { name, description });
};

export const searchForums = async (searchQuery) => {
  return await API.get(`/search?query=${searchQuery}`);
};

export const getUserForums = async () => {
  return await API.get('/user-forums');
};
