const input = document.querySelector(".slider__input");
const image = document.querySelector(".slider__image");

const handleMoveSlider = (event) => {
  const value = event.target.value;
  image.style.width = `${value * 5}px`;
};

const debouncedHandleMoveSlider = _.debounce(handleMoveSlider, 200);

input.addEventListener("input", debouncedHandleMoveSlider);
