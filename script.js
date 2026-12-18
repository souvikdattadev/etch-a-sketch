const sketchPad = document.getElementById("sketch-pad");
const boxCountBtn = document.querySelector("#box-count-btn");
let defaultBoxSize = sketchPad.clientWidth / 4;
let defaultTotalBoxes = 16;

function boxes(boxSize, totalBoxes, clearBoxes = false) {
    if (clearBoxes) {
        clearOldBoxes()
    }
  for (let i = 1; i <= totalBoxes; i++) {
    const box = document.createElement("div");
    box.style.height = `${boxSize}px`;
    box.style.width = `${boxSize}px`;
    box.classList.add("box");
    sketchPad.appendChild(box);
    hover(box);
  }
}

function hover(box) {
  box.addEventListener("mouseenter", () => {
    box.style.backgroundColor = "blue";
  });
}

boxCountBtn.addEventListener("click", () => {
  let boxNumber = parseInt(prompt("Enter Box Number", ""));
  let newTotalBoxes = boxNumber * boxNumber;
  let newBoxSize = sketchPad.clientWidth / boxNumber;
  boxes(newBoxSize, newTotalBoxes, true)
});

function clearOldBoxes() {
    [...sketchPad.children].forEach((child) => child.remove());
}

boxes(defaultBoxSize, defaultTotalBoxes);
