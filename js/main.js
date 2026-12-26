import './form.js';
import { getData } from './api.js';
import { renderPictures } from './pictures.js';
import { showAlert } from './message.js';
import { debounce } from './util.js';
import { initFilter, getFilteredPictures } from './filter.js';

getData()
  .then((photos) => {
    const debouncedRenderPictures = debounce(renderPictures);
    initFilter(photos, debouncedRenderPictures);
    renderPictures(getFilteredPictures());
  })
  .catch((err) => {
    showAlert(err.message);
  });
