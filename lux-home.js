// Lux home: hero slider + reveal-on-scroll
export default function initLuxHome() {
  document.querySelectorAll('[data-lux-hero]').forEach(hero => {
    const slides = [...hero.querySelectorAll('.lux-hero__slide')];
    const dots = [...hero.querySelectorAll('.lux-hero__dots button')];
    if (slides.length < 2) return;
    let i = 0, timer;
    const go = n => {
      slides[i].classList.remove('is-active'); dots[i]?.classList.remove('is-active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('is-active'); dots[i]?.classList.add('is-active');
    };
    const play = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 6000); };
    dots.forEach((d, n) => d.addEventListener('click', () => { go(n); play(); }));
    play();
  });
  const els = document.querySelectorAll('.lux-reveal');
  if (!('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('is-visible'));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  }), { threshold: .15 });
  els.forEach(e => io.observe(e));
}
