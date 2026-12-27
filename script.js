const video = document.getElementById('background-video');
const sound = document.getElementById('sound');
const [label] = sound.querySelectorAll('b');

function syncSound() {
  const muted = video.muted;
  sound.setAttribute('aria-pressed', String(!muted));
  label.textContent = muted ? 'Ativar áudio' : 'Desativar áudio';
  sound.setAttribute('aria-label', muted ? 'Ativar áudio' : 'Desativar áudio');
}

sound.addEventListener('click', async () => {
  const wasMuted = video.muted;
  if (wasMuted) {
    video.muted = false;
    video.volume = 1;
    await video.play().catch(() => {});
    if (video.muted) label.textContent = 'Toque no vídeo para ouvir';
  } else {
    video.muted = true;
  }
  syncSound();
});

video.addEventListener('volumechange', syncSound);
syncSound();
