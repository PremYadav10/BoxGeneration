const boxCount = document.querySelector("#boxCount");
const width = document.querySelector("#width");
const height = document.querySelector("#height");
const bgColorInput = document.querySelector("#BgColor");
const borderRadius = document.querySelector("#borderRadius");
const boxText = document.querySelector("#boxText");
const textColorInput = document.querySelector("#textColor");
const gap = document.querySelector("#gap");

const boxForm = document.querySelector("#boxForm");
const outputArea = document.querySelector("#outputArea");

const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

boxForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const count = Number(boxCount.value);

  if (isNaN(count) || count < 1) {
    alert("Please enter a valid number of boxes.");
    return;
  }

  const w = `${width.value}px`;
  const h = `${height.value}px`;
  const bgColor = bgColorInput.value.trim();
  const radius = `${borderRadius.value}px`;
  const text = boxText.value.trim();
  const textColor = textColorInput.value.trim();
  const boxGap = `${gap.value}px`;

  if (!hexRegex.test(bgColor)) {
    alert("Please enter a valid background color hex code.");
    return;
  }

  if (!hexRegex.test(textColor)) {
    alert("Please enter a valid text color hex code.");
    return;
  }

  outputArea.innerHTML = "";
  outputArea.style.gap = boxGap;


  for (let i = 0; i < count; i++) {
    const box = document.createElement("div");

    box.classList.add("box");

    box.style.width = w;
    box.style.height = h;
    box.style.backgroundColor = bgColor;
    box.style.borderRadius = radius;
    box.style.color = textColor;
    box.textContent = text;

    outputArea.appendChild(box);
  }

});