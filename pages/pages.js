// Starfield background (used on every content page)
const starfield = document.getElementById('starfield');
if (starfield) {
  for (let i = 0; i < 60; i += 1) {
    const star = document.createElement('span');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    starfield.appendChild(star);
  }
}

// Notes toggle (notes.html)
const noteButtons = document.querySelectorAll('.note-toggle');
noteButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.note-card');
    noteButtons.forEach((item) => {
      const currentCard = item.closest('.note-card');
      if (currentCard !== card) currentCard.classList.remove('open');
    });
    card.classList.toggle('open');
  });
});

// Gallery lightbox (gallery.html)
// Gallery lightbox (gallery.html)
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDescription = document.getElementById('lightbox-description');
  const closeLightbox = document.getElementById('close-lightbox');
  const galleryButtons = document.querySelectorAll('.gallery-card');

  galleryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      lightboxImage.src = button.dataset.image;
      lightboxImage.alt = button.dataset.title;
      lightboxTitle.textContent = button.dataset.title;
      lightboxDescription.textContent = button.dataset.description;
      lightbox.classList.remove('hidden');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  const closeModal = () => {
    lightbox.classList.add('hidden');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  closeLightbox.addEventListener('click', closeModal);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.classList.contains('hidden')) return;
    if (event.key === 'Escape') closeModal();
  });
}

// Song players (songs.html)
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${secs}`;
}

function updateAudioProgress(card) {
  const audio = card.querySelector('audio');
  const progress = card.querySelector('.timeline-progress');
  const currentTimeEl = card.querySelector('.song-current-time');
  const durationEl = card.querySelector('.song-duration');
  const status = card.querySelector('.player-status');

  if (!audio) return;
  const duration = audio.duration || 0;
  const ratio = duration ? audio.currentTime / duration : 0;

  if (progress) progress.style.transform = `scaleX(${ratio})`;
  if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
  if (durationEl) durationEl.textContent = duration ? formatTime(duration) : '0:00';
  if (status) status.textContent = audio.paused
    ? `Paused at ${formatTime(audio.currentTime)} / ${formatTime(duration)}`
    : `Playing ${formatTime(audio.currentTime)} / ${formatTime(duration)}`;
}

function stopSong(card) {
  const audio = card.querySelector('audio');
  const button = card.querySelector('.song-play-btn');
  const status = card.querySelector('.player-status');
  if (!audio || !button) return;

  audio.pause();
  button.textContent = 'Play song';
  if (audio.currentTime >= audio.duration) {
    audio.currentTime = 0;
  }
  if (status) status.textContent = 'Tap play to listen to the song.';
  updateAudioProgress(card);
}

const songCards = document.querySelectorAll('.song-card');

function setupSongCard(card) {
  const audio = card.querySelector('audio');
  const button = card.querySelector('.song-play-btn');
  const timeline = card.querySelector('.song-timeline');

  if (!audio || !button) return;

  const pauseOthers = () => {
    songCards.forEach((other) => {
      if (other !== card) {
        const otherAudio = other.querySelector('audio');
        const otherButton = other.querySelector('.song-play-btn');
        if (otherAudio && !otherAudio.paused) {
          otherAudio.pause();
          if (otherButton) otherButton.textContent = 'Play song';
        }
      }
    });
  };

  button.addEventListener('click', () => {
    if (audio.paused) {
      pauseOthers();
      audio.play().then(() => {
        button.textContent = 'Pause song';
        updateAudioProgress(card);
      }).catch(() => {
        const status = card.querySelector('.player-status');
        if (status) status.textContent = `Audio unavailable. Add ${audio.querySelector('source')?.src || 'the MP3 file'}.`;
      });
    } else {
      audio.pause();
      button.textContent = 'Play song';
    }
  });

  audio.addEventListener('timeupdate', () => updateAudioProgress(card));
  audio.addEventListener('pause', () => updateAudioProgress(card));
  audio.addEventListener('ended', () => {
    button.textContent = 'Play song';
    updateAudioProgress(card);
  });
  audio.addEventListener('loadedmetadata', () => updateAudioProgress(card));

  if (timeline) {
    timeline.addEventListener('click', (event) => {
      const rect = timeline.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      if (audio.duration) {
        audio.currentTime = ratio * audio.duration;
        updateAudioProgress(card);
      }
    });
  }
}

songCards.forEach(setupSongCard);


// Days-together counter (home.html)
(function startDaysCounter() {
  const counterEl = document.getElementById('days-counter');
  if (!counterEl) return;

  // CHANGE THIS to the date you two got together (YYYY-MM-DD)
  const startDate = new Date('2020-07-26T00:00:00');
  const today = new Date();
  const diffMs = today - startDate;
  const totalDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));

  // Count up animation
  let current = 0;
  const duration = 1400;
  const stepTime = Math.max(16, Math.floor(duration / totalDays)) || 16;
  const increment = Math.max(1, Math.ceil(totalDays / (duration / 16)));

  const tick = () => {
    current = Math.min(totalDays, current + increment);
    counterEl.textContent = current.toLocaleString();
    if (current < totalDays) {
      window.setTimeout(tick, 16);
    }
  };
  tick();
})();

// Envelope open animation (letter.html)
(function setupEnvelope() {
  const stage = document.getElementById('envelope-stage');
  const envelope = document.getElementById('envelope');
  const letterCard = document.getElementById('letter-card');
  if (!stage || !envelope || !letterCard) return;

  let opened = false;

  envelope.addEventListener('click', () => {
    if (opened) return;
    opened = true;

    envelope.classList.add('is-open');

    window.setTimeout(() => {
      // Measure the letter's real height instead of relying on a fixed
      // max-height, so long letters never get clipped on any screen size.
      letterCard.style.maxHeight = `${letterCard.scrollHeight}px`;
      letterCard.classList.add('is-visible');
      stage.classList.add('is-done');
      letterCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 900);
  });
})();