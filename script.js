const text = "NEDELJA MODE";
const animatedText = document.getElementById("animatedText");
let index = 0;
function typeWriter() {
  if (index < text.length) {
    animatedText.textContent += text.charAt(index);
    index++;
    setTimeout(typeWriter, 100);
  }
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.onscroll = function () {
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    scrollTopBtn.style.display = "flex";
  } else {
    scrollTopBtn.style.display = "none";
  }
};
scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
}
window.onload = typeWriter;
document.querySelectorAll('.slider').forEach(slider => {
  const track = slider.querySelector('.track');
  const btn = slider.querySelector('.toggleBtn');
  let isPaused = false;
  btn.addEventListener('click', () => {
    isPaused = !isPaused;
    track.style.animationPlayState = isPaused ? 'paused' : 'running';
    btn.textContent = isPaused ? 'Nastavi' : 'Pauziraj';
  });
  slider.addEventListener('mouseenter', () => {
    track.style.animationPlayState = 'paused';
  });
  slider.addEventListener('mouseleave', () => {
    if (!isPaused) {
      track.style.animationPlayState = 'running';
    }
  });
});