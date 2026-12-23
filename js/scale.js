
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const initScale = () => {
  const uploadForm = document.querySelector('.img-upload__form');
  const fileInput = uploadForm.querySelector('.img-upload__input');
  const previewImage = uploadForm.querySelector('.img-upload__preview img');
  const scaleInput = uploadForm.querySelector('.scale__control--value');
  const smallerButton = uploadForm.querySelector('.scale__control--smaller');
  const biggerButton = uploadForm.querySelector('.scale__control--bigger');

  const setScale = (value) => {
    scaleInput.value = `${value}%`;
    previewImage.style.transform = `scale(${value / 100})`;
  };

  const onSmallerButtonClick = () => {
    const currentScale = parseInt(scaleInput.value, 10);
    setScale(Math.max(MIN_SCALE, currentScale - SCALE_STEP));
  };

  const onBiggerButtonClick = () => {
    const currentScale = parseInt(scaleInput.value, 10);
    setScale(Math.min(MAX_SCALE, currentScale + SCALE_STEP));
  };

  const enableScale = () => {
    smallerButton.addEventListener('click', onSmallerButtonClick);
    biggerButton.addEventListener('click', onBiggerButtonClick);
  };

  const disableScale = () => {
    smallerButton.removeEventListener('click', onSmallerButtonClick);
    biggerButton.removeEventListener('click', onBiggerButtonClick);

    setScale(MAX_SCALE);
  };

  fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
      enableScale();
    }
  });

  uploadForm.addEventListener('reset', disableScale);

  setScale(MAX_SCALE);
};

export { initScale };
