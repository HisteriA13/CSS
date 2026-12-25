const indicator = document.querySelector(".scroll-indicator");
const number = document.querySelector(".num");

window.addEventListener("scroll", () => {
  if (!indicator) return;

  const maxHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollRatio = maxHeight > 0 ? window.scrollY / maxHeight : 0;
  const angle = scrollRatio * 360;

  indicator.style.background = `conic-gradient(from 0deg, #240046 0%, #ff0055 ${angle / 2}deg, #d9ff00 ${angle}deg, #fff ${angle}deg)`;
  let percent = Math.round(scrollRatio * 100);

  number.textContent = `${percent}%`;
});
