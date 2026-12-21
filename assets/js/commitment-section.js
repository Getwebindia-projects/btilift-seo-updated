(() => {
  const section = document.querySelector('.hind-commitment-section');
  if (!section || !('IntersectionObserver' in window)) return;

  const revealItems = section.querySelectorAll('.hind-commitment-intro, .hind-commitment-card');
  section.classList.add('hind-commitment-has-reveal');

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      section.classList.add('hind-commitment-is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.16 });

  observer.observe(section);
  revealItems.forEach((item, index) => item.style.setProperty('--hind-reveal-delay', `${index * 80}ms`));
})();
