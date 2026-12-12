const stage = document.getElementById("stage");
const btn = document.getElementById("switchBtn");
const labelDay = document.getElementById("labelDay");
const labelNight = document.getElementById("labelNight");

let isNight = false;

function randomDots(container, count) {
  if (!container) return;

  const dots = [];

  for (let i = 0; i < count; i += 1) {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const delay = (Math.random() * 3).toFixed(2);
    const dot = document.createElement("span");

    dot.style.left = `${x}%`;
    dot.style.top = `${y}%`;
    dot.style.animationDelay = `${delay}s`;
    dots.push(dot);
  }

  container.replaceChildren(...dots);
}

randomDots(document.getElementById("pageStars"), 50);
randomDots(document.getElementById("trackStars"), 14);

function setState(night) {
  isNight = night;

  document.body.classList.toggle("night", night);
  stage.classList.toggle("night", night);
  btn.classList.toggle("night", night);
  btn.classList.toggle("on", night);
  btn.setAttribute("aria-pressed", String(night));

  labelDay.classList.toggle("visible", !night);
  labelNight.classList.toggle("visible", night);
}

btn.addEventListener("click", () => {
  setState(!isNight);
});

btn.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
    event.preventDefault();
    setState(!isNight);
  }
});

setState(false);