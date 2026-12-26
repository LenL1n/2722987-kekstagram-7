const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');

const showAlert = (message) => {
  const alertContainer = document.createElement('div');
  alertContainer.classList.add('data-error');
  alertContainer.textContent = message;
  document.body.append(alertContainer);
};

const showMessage = (template, buttonClass) => {
  const messageElement = template.cloneNode(true);
  const closeButton = messageElement.querySelector(buttonClass);

  const onDocumentKeydown = (evt) => {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  };

  const onOverlayClick = (evt) => {
    if (evt.target === messageElement) {
      closeMessage();
    }
  };

  function closeMessage() {
    messageElement.remove();
    document.removeEventListener('keydown', onDocumentKeydown, true);
  }

  messageElement.style.zIndex = '100';

  closeButton.addEventListener('click', closeMessage);
  messageElement.addEventListener('click', onOverlayClick);
  document.addEventListener('keydown', onDocumentKeydown, true);

  document.body.append(messageElement);
};

const showSuccessMessage = () => showMessage(successTemplate, '.success__button');
const showErrorMessage = () => showMessage(errorTemplate, '.error__button');

export { showAlert, showSuccessMessage, showErrorMessage };
