// Scroll-reveal for cards
const els = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
els.forEach((el) => io.observe(el));

// Fallback: reveal everything shortly after load in case IO isn't supported
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  }, 50);
});
