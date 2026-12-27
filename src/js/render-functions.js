import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const lightbox = GLightbox({ selector: '.gallery .glightbox', loop: true });

// Помилки завантаження зображень не спливають, тому слухаємо їх у фазі захоплення.
document.addEventListener('error', retryImage, true);

function retryImage({ target }) {
  if (!(target instanceof HTMLImageElement)) return;
  if (!target.matches('.gallery img, .gslide-image img')) return;

  const retries = Number(target.dataset.retries || 0);
  if (retries >= 2) return;

  const src = target.src;
  target.dataset.retries = retries + 1;
  setTimeout(
    () => {
      if (target.isConnected && target.src === src && !target.naturalWidth) {
        target.src = src;
      }
    },
    500 * (retries + 1)
  );
}

function createCard(image) {
  const card = document.createElement('li');
  const link = document.createElement('a');
  link.className = 'glightbox';
  link.href = image.largeImageURL;
  link.setAttribute('data-description', image.tags);

  const thumbnail = document.createElement('img');
  thumbnail.src = image.webformatURL;
  thumbnail.alt = image.tags;
  link.append(thumbnail);

  const info = document.createElement('div');
  info.className = 'info';

  for (const key of ['likes', 'views', 'comments', 'downloads']) {
    const stat = document.createElement('p');
    const label = document.createElement('b');
    label.textContent = key[0].toUpperCase() + key.slice(1);
    stat.append(label, String(image[key]));
    info.append(stat);
  }

  card.append(link, info);
  return card;
}

export function createGallery(images) {
  gallery.replaceChildren(...images.map(createCard));
  lightbox.reload();
}

export function clearGallery() {
  gallery.replaceChildren();
}

export function showLoader() {
  loader.classList.add('is-visible');
}

export function hideLoader() {
  loader.classList.remove('is-visible');
}
