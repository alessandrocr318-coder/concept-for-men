const video = document.getElementById('background-video');
const sound = document.getElementById('sound');
const [label] = sound.querySelectorAll('b');

function syncSound() {
  const muted = video.muted;
  sound.setAttribute('aria-pressed', String(!muted));
  label.textContent = muted ? 'Ativar áudio' : 'Desativar áudio';
}

sound.addEventListener('click', async () => {
  video.muted = !video.muted;
  if (!video.muted) await video.play().catch(() => {});
  syncSound();
});

video.addEventListener('volumechange', syncSound);
syncSound();
