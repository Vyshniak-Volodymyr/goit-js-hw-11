import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';

const form = document.querySelector('.form');
const searchInput = form.querySelector('input[name="search-text"]');
let latestRequestId = 0;

// Дозволяємо submit для порожнього поля, щоб показати iziToast.
form.noValidate = true;
form.addEventListener('submit', handleSubmit);

function handleSubmit(event) {
  event.preventDefault();
  const query = searchInput.value.trim();

  if (!query) {
    iziToast.error({ message: 'Please enter a search query.' });
    return;
  }

  const requestId = ++latestRequestId;
  clearGallery();
  showLoader();

  getImagesByQuery(query)
    .then(data => {
      if (requestId !== latestRequestId) return;

      if (data.hits.length === 0) {
        iziToast.error({
          message:
            'Sorry, there are no images matching your search query. Please try again!',
        });
        return;
      }

      createGallery(data.hits);
    })
    .catch(() => {
      if (requestId !== latestRequestId) return;

      iziToast.error({
        message: 'Could not load images. Please try again later.',
      });
    })
    .finally(() => {
      if (requestId === latestRequestId) hideLoader();
    });
}
