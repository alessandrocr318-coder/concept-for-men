const video = document.querySelector('.page-video');
const soundToggle = document.querySelector('.sound-toggle');
const soundLabel = soundToggle?.querySelector('.sound-toggle__label');
const mediaStatus = document.querySelector('.media-status');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function syncSoundControl() {
  if (!soundToggle || !video) return;
  const muted = video.muted;
  soundToggle.setAttribute('aria-pressed', String(!muted));
  soundToggle.setAttribute('aria-label', muted ? 'Ativar som' : 'Desativar som');
  if (soundLabel) soundLabel.textContent = muted ? 'Ativar som' : 'Desativar som';
}

function showMediaFallback() {
  document.body.classList.add('media-fallback');
  if (mediaStatus) mediaStatus.hidden = false;
  if (soundToggle) soundToggle.disabled = true;
}

function syncMotionState() {
  document.body.classList.toggle('reduce-motion', reduceMotion.matches);
  if (!video) return;
  if (reduceMotion.matches) video.pause();
  else video.play().catch(() => {});
}

reduceMotion.addEventListener?.('change', syncMotionState);
video?.addEventListener('play', syncSoundControl);
video?.addEventListener('pause', syncSoundControl);
video?.addEventListener('volumechange', syncSoundControl);
video?.addEventListener('error', showMediaFallback);
video?.addEventListener('stalled', showMediaFallback);
video?.addEventListener('loadeddata', () => document.body.classList.remove('media-fallback'));

soundToggle?.addEventListener('click', async () => {
  if (!video || soundToggle.disabled) return;
  video.muted = !video.muted;
  if (!video.muted) await video.play().catch(() => {});
  syncSoundControl();
});

const lente = document.querySelector('.lente-reveal');
const LOGO_REVEAL_AT = 4.9;
let logoRevealed = false;
const revealLogo = () => {
  if (!lente || logoRevealed) return;
  logoRevealed = true;
  lente.classList.add('is-visible');
};
const syncLogoToVideo = () => {
  if (!lente) return;
  if (reduceMotion.matches || !video || document.body.classList.contains('media-fallback')) {
    revealLogo();
    return;
  }
  if (video.currentTime < 0.25) {
    logoRevealed = false;
    lente.classList.remove('is-visible');
  } else if (video.currentTime >= LOGO_REVEAL_AT) {
    revealLogo();
  }
};
video?.addEventListener('timeupdate', syncLogoToVideo);
video?.addEventListener('loadedmetadata', syncLogoToVideo);
syncSoundControl();
syncMotionState();
video?.addEventListener('loadeddata', revealLogo);
video?.addEventListener('canplay', revealLogo);
window.setTimeout(revealLogo, 1200);
lente?.addEventListener('click', () => {
  const animated = [lente, ...lente.querySelectorAll('.lente-drop, .lente-glass, .lente-sheen')];
  animated.forEach((el) => { el.style.animation = 'none'; });
  void lente.offsetWidth;
  animated.forEach((el) => { el.style.animation = ''; });
});
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
reveals.forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  observer.observe(el);
});
const menu = document.querySelector('.menu-button');
const header = document.querySelector('.site-header');
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  header.classList.toggle('menu-open', !open);
});