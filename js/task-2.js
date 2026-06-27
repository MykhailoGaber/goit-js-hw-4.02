const box = document.querySelector("#box");

const handleMoveBox = (event) => {
  const mouseX = event.offsetX;
  const mouseY = event.offsetY;

  box.style.left = `${mouseX}px`;
  box.style.top = `${mouseY}px`;
};

const debouncedHandleMoveBox = _.debounce(handleMoveBox, 100);

document.addEventListener("mousemove", debouncedHandleMoveBox);
