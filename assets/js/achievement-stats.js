(function () {
  'use strict';

  // Update these values to refresh the achievement cards without editing the markup.
  var stats = {
    experience: { value: 12, suffix: '+', label: 'Years of Industry Experience' },
    installations: { value: 500, suffix: '+', label: 'Successful Installations' },
    categories: { value: 8, suffix: '+', label: 'Lift & MHE Solution Categories' },
    support: { value: '24/7', suffix: '', label: 'Service & AMC Support' }
  };
  var section = document.querySelector('.bti-achievements');
  if (!section) return;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setValue(card, config, animate) {
    var number = card.querySelector('.bti-stat-number');
    var label = card.querySelector('.bti-stat-label');
    if (!number || !label) return;
    label.textContent = config.label;
    if (!animate || typeof config.value !== 'number') { number.textContent = String(config.value) + config.suffix; return; }
    var start = null;
    function step(time) {
      if (!start) start = time;
      var progress = Math.min((time - start) / 900, 1);
      number.textContent = Math.floor(progress * config.value) + config.suffix;
      if (progress < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  function showStats() {
    section.querySelectorAll('[data-stat-key]').forEach(function (card) {
      var config = stats[card.dataset.statKey];
      if (config && !card.dataset.counted) { card.dataset.counted = 'true'; setValue(card, config, !reduceMotion); }
    });
  }

  if (!('IntersectionObserver' in window) || reduceMotion) { showStats(); return; }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) { if (entry.isIntersecting) { showStats(); observer.disconnect(); } });
  }, { threshold: 0.25 });
  observer.observe(section);
}());
