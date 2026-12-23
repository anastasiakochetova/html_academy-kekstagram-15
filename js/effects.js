
const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const initEffects = () => {
  const uploadForm = document.querySelector('.img-upload__form');
  const fileInput = uploadForm.querySelector('.img-upload__input');
  const previewImage = uploadForm.querySelector('.img-upload__preview img');
  const effectsList = uploadForm.querySelector('.effects__list');
  const effectContainer = uploadForm.querySelector('.img-upload__effect-level');
  const effectLevelInput = uploadForm.querySelector('.effect-level__value');
  const slider = uploadForm.querySelector('.effect-level__slider');
  const originalEffect = effectsList.querySelector('[value="none"]');

  let currentEffect = 'none';

  noUiSlider.create(slider, {
    range: { min: 0, max: 1 },
    start: 1,
    step: 0.1,
    connect: 'lower',
  });

  const onSliderUpdate = () => {
    if (currentEffect === 'none') {
      previewImage.style.filter = '';
      effectLevelInput.value = '';
      return;
    }

    const effect = EFFECTS[currentEffect];
    const value = Number(slider.noUiSlider.get());

    effectLevelInput.value = value;
    previewImage.style.filter = `${effect.filter}(${value}${effect.unit})`;
  };

  const resetEffects = () => {
    slider.noUiSlider.off('update.effects');

    currentEffect = 'none';
    originalEffect.checked = true;
    effectContainer.classList.add('hidden');
    previewImage.style.filter = '';
    effectLevelInput.value = '';
  };

  const onEffectsListChange = (evt) => {
    if (!evt.target.matches('.effects__radio')) {
      return;
    }

    currentEffect = evt.target.value;

    if (currentEffect === 'none') {
      resetEffects();
      return;
    }

    const effect = EFFECTS[currentEffect];

    slider.noUiSlider.off('update.effects');

    effectContainer.classList.remove('hidden');

    slider.noUiSlider.updateOptions({
      range: { min: effect.min, max: effect.max },
      step: effect.step,
      start: effect.max,
    });

    slider.noUiSlider.on('update.effects', onSliderUpdate);
  };

  const enableEffects = () => {
    effectsList.addEventListener('change', onEffectsListChange);
  };

  const disableEffects = () => {
    effectsList.removeEventListener('change', onEffectsListChange);
    resetEffects();
  };

  fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
      enableEffects();
    }
  });

  uploadForm.addEventListener('reset', disableEffects);

  resetEffects();
};

export { initEffects };
