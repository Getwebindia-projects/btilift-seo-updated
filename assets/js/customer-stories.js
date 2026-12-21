(function () {
  'use strict';

  var modal = document.getElementById('customer-story-modal');
  if (!modal) return;

  var dialog = modal.querySelector('.bti-video-modal-dialog');
  var title = document.getElementById('customer-story-modal-title');
  var player = modal.querySelector('.bti-video-modal-player');
  var placeholder = modal.querySelector('.bti-video-modal-placeholder');
  var triggers = document.querySelectorAll('.bti-video-story-trigger');
  var lastTrigger = null;

  function closeModal() {
    player.innerHTML = '';
    player.hidden = true;
    placeholder.hidden = false;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('bti-video-modal-open');
    if (lastTrigger) lastTrigger.focus();
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      lastTrigger = trigger;
      title.textContent = trigger.getAttribute('data-video-title') || 'Customer story';
      var videoUrl = trigger.getAttribute('data-video-src');
      if (videoUrl) {
        var frame = document.createElement('iframe');
        frame.src = videoUrl;
        frame.title = title.textContent;
        frame.loading = 'lazy';
        frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        frame.allowFullscreen = true;
        player.appendChild(frame);
        player.hidden = false;
        placeholder.hidden = true;
      }
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('bti-video-modal-open');
      dialog.focus();
    });
  });

  modal.querySelectorAll('[data-video-modal-close]').forEach(function (closeButton) {
    closeButton.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (event) {
    if (!modal.hidden && event.key === 'Escape') closeModal();
    if (!modal.hidden && event.key === 'Tab') {
      var focusable = dialog.querySelectorAll('button:not([disabled]), iframe');
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}());
