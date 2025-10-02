//Define container principal 800x800
const mainContainer = document.querySelector(".container");
const littleBox = document.querySelector(".box");
//Botões
const clearButton = document.querySelector(".btnClear");
const gridSizeButton = document.querySelector(".btnGrid");
const rainbowButton = document.querySelector(".btnRainbow");
// Variavel dos grids
let num = 16;
// Variavel para linkar com outra função
let currentBox = null;
// Principal função para adicionar os grids (Padrão Inicial 16x16)
function addGrid(num) {
  mainContainer.innerHTML = "";
  const squareSize = 800 / num;
  for (let i = 0; i < num * num; i++) {
    const square = document.createElement("div");
    square.classList.add("box");
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;
    square.dataset.hover = `0`;
    mainContainer.appendChild(square);
  }
}

//Hover ja implementado rainbow, só trocar o background color
mainContainer.addEventListener("mouseover", function (e) {
  const boxed = e.target.closest(".box");
  if (!boxed) return;
  currentBox = boxed;
  let r = Math.floor(Math.random() * 255);
  let g = Math.floor(Math.random() * 255);
  let b = Math.floor(Math.random() * 255);
  let a = 1;
  let rgb = `rgba(${r}, ${g}, ${b}, ${a})`;
  if (boxed.dataset.hover === "0") {
    boxed.style.backgroundColor = `black`;
    console.log(boxed);
  } else {
    boxed.style.backgroundColor = rgb;
    console.log(boxed);
  }
});

// Chama função
addGrid(num);

//Clear Button
clearButton.addEventListener("click", () => {
  mainContainer.querySelectorAll(".box").forEach((el) => {
    el.style.backgroundColor = `lightgray`;
  });
});

//Grid Size Button
gridSizeButton.addEventListener("click", () => {
  input = prompt("Especify grid size between 0 - 100.");
  if (input > 100 || input < 0 || input === null) {
    alert("Only numbers between 0-100");
    input = 16;
  }
  num = input;
  addGrid(num);
});

//Rainbow Button
rainbowButton.addEventListener("click", () => {
  mainContainer.querySelectorAll(".box").forEach((e) => {
    if (e.dataset.hover === `0`) {
      e.dataset.hover = `1`;
    } else {
      e.dataset.hover = `0`;
    }
  });
});
