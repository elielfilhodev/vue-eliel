export default defineNuxtPlugin(() => {
  const root = document.documentElement;
  // Force dark theme
  root.classList.add('tw-dark');
  try { localStorage.setItem('theme', 'dark'); } catch {}

  // reveal observer
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('revealed'); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
});
