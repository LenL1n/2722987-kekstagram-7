const MAX_HASHTAGS_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsField = uploadForm.querySelector('.text__hashtags');
const descriptionField = uploadForm.querySelector('.text__description');

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const validateComment = (value) => value.length <= MAX_COMMENT_LENGTH;

const normalizeTags = (tagString) => tagString
  .trim()
  .split(/\s+/)
  .filter((tag) => Boolean(tag.length));

const hasValidTags = (value) => normalizeTags(value).every((tag) => HASHTAG_REGEX.test(tag));

const hasValidCount = (value) => normalizeTags(value).length <= MAX_HASHTAGS_COUNT;

const hasUniqueTags = (value) => {
  const lowerCaseTags = normalizeTags(value).map((tag) => tag.toLowerCase());
  return lowerCaseTags.length === new Set(lowerCaseTags).size;
};

const closeUploadModal = () => {
  uploadForm.reset();
  pristine.reset();
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

const openUploadModal = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeUploadModal();
  }
}

const onFieldKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
};

const onFileInputChange = () => {
  openUploadModal();
};

const onCancelButtonClick = () => {
  closeUploadModal();
};

const onFormSubmit = (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
};

pristine.addValidator(
  hashtagsField,
  hasValidTags,
  'Хэштег должен начинаться с #, содержать только буквы и цифры и быть не длиннее 20 символов',
  1,
  true
);

pristine.addValidator(
  hashtagsField,
  hasUniqueTags,
  'Хэштеги не должны повторяться',
  2,
  true
);

pristine.addValidator(
  hashtagsField,
  hasValidCount,
  'Нельзя указать больше пяти хэштегов',
  3,
  true
);

pristine.addValidator(
  descriptionField,
  validateComment,
  'Длина комментария не должна превышать 140 символов'
);

fileInput.addEventListener('change', onFileInputChange);
cancelButton.addEventListener('click', onCancelButtonClick);
hashtagsField.addEventListener('keydown', onFieldKeydown);
descriptionField.addEventListener('keydown', onFieldKeydown);
uploadForm.addEventListener('submit', onFormSubmit);
