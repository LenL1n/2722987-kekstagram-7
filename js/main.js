import './form.js';
import { getData } from './api.js';
import { renderPictures } from './pictures.js';
import { showAlert } from './message.js';

getData()
  .then((photos) => {
    renderPictures(photos);
  })
  .catch((err) => {
    showAlert(err.message);
  });
