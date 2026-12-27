import axios from 'axios';

const API_URL = 'https://pixabay.com/api/';
const API_KEY = import.meta.env.VITE_PIXABAY_API_KEY;

export function getImagesByQuery(query) {
  if (!API_KEY) {
    return Promise.reject(new Error('Pixabay API key is missing.'));
  }

  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
  };

  return axios.get(API_URL, { params }).then(response => response.data);
}
