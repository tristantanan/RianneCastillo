const correctPasscode = '0726';

const heroScreen = document.getElementById('hero-screen');
const passcodeScreen = document.getElementById('passcode-screen');
const questionScreen = document.getElementById('question-screen');
const yesScreen = document.getElementById('yes-screen');
const noScreen = document.getElementById('no-screen');
const menuScreen = document.getElementById('menu-screen');
const introOverlay = document.getElementById('intro-overlay');
const introHeart = document.getElementById('intro-heart');
const introMessage = document.getElementById('intro-message');
const introStars = document.getElementById('intro-stars');

const unlockBtn = document.getElementById('unlock-btn');
const backToHeroBtn = document.getElementById('back-to-hero');
const passcodeMessage = document.getElementById('passcode-message');
const passcodeDisplay = document.getElementById('passcode-display');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const proceedBtn = document.getElementById('proceed-btn');
const goBackBtn = document.getElementById('go-back-btn');

function showScreen(screen) {
  [heroScreen, passcodeScreen, questionScreen, yesScreen, noScreen, menuScreen].forEach((item) => {
    if (item) item.classList.remove('active');
  });
  if (screen) screen.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

if (unlockBtn) unlockBtn.addEventListener('click', () => showScreen(passcodeScreen));
if (backToHeroBtn) backToHeroBtn.addEventListener('click', () => showScreen(heroScreen));

function createIntroStars() {
  if (!introStars) return;
  introStars.innerHTML = '';
  const count = 42;
  for (let i = 0; i < count; i += 1) {
    const star = document.createElement('span');
    star.className = 'intro-star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    star.style.opacity = `${0.2 + Math.random() * 0.8}`;
    introStars.appendChild(star);
  }
}

function buildIntroHeart() {
  if (!introHeart) return [];
  introHeart.innerHTML = '';
  const photos = [
    'pages/images/love1.jpg',
    'pages/images/love2.jpg',
    'pages/images/love3.jpg',
    'pages/images/love4.jpg',
    'pages/images/love5.jpg',
    'pages/images/love6.jpg',
    'pages/images/beautiful.jpg',
    'pages/images/b1.jpg',
    'pages/images/b2.jpg',
    'pages/images/b3.jpg',
    'pages/images/b4.jpg',
    'pages/images/b5.jpg',
    'pages/images/b6.jpg',
    'pages/images/b7.jpg',
    'pages/images/b8.jpg',
    'pages/images/b9.jpg',
    'pages/images/b10.jpg',
    'pages/images/b11.jpg',
    'pages/images/b12.jpg',
    'pages/images/us.jpg',
    'pages/images/us.jpg',
    'pages/images/us2.jpg',
    'pages/images/us3.jpg',
    'pages/images/us4.jpg',
    'pages/images/love1.jpg',
    'pages/images/love2.jpg',
    'pages/images/love3.jpg',
    'pages/images/love4.jpg',
    'pages/images/love5.jpg',
    'pages/images/me1.jpg'
  ];

  const count = photos.length;

  // Classic heart parametric curve: x = 16sin^3(t), y = 13cos(t) - 5cos(2t) - 2cos(3t) - cos(4t)
  const rawPoints = [];
  for (let i = 0; i < count; i += 1) {
    const t = (Math.PI * 2 * i) / count;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    rawPoints.push({ x, y: -y });
  }

  const xs = rawPoints.map((p) => p.x);
  const ys = rawPoints.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const midX = (minX + maxX) / 2;
  const midY = (minY + maxY) / 2;
  const scale = Math.max(maxX - minX, maxY - minY);
  const targetSize = 76;

  const positions = [];
  rawPoints.forEach((point, index) => {
    const nx = ((point.x - midX) / scale) * targetSize;
    const ny = ((point.y - midY) / scale) * targetSize;
    const x = 50 + nx;
    const y = 50 + ny;

    const photo = document.createElement('img');
    photo.className = 'intro-photo';
    photo.src = photos[index % photos.length];
    photo.alt = 'Memory';
    photo.style.left = `${x}%`;
    photo.style.top = `${y}%`;
    photo.style.width = `${44 + (index % 4) * 6}px`;
    introHeart.appendChild(photo);
    positions.push(photo);
  });

  return positions;
}

function typeIntroMessage(text, callback) {
  if (!introMessage) {
    callback();
    return;
  }

  introMessage.textContent = '';
  introMessage.classList.add('is-visible');

  let index = 0;
  const typing = window.setInterval(() => {
    introMessage.textContent += text[index];
    index += 1;
    if (index >= text.length) {
      window.clearInterval(typing);
      window.setTimeout(callback, 1200);
    }
  }, 34);
}

function finishIntroSequence() {
  if (introOverlay) {
    introOverlay.classList.add('hidden');
  }
  showScreen(heroScreen);
}

function runIntroSequence() {
  createIntroStars();
  const photos = buildIntroHeart();
  if (!introOverlay || !introMessage) {
    finishIntroSequence();
    return;
  }

  let revealIndex = 0;
  const revealNextPhoto = () => {
    if (revealIndex >= photos.length) {
      window.setTimeout(() => {
        photos.forEach((photo) => photo.classList.add('is-fading'));
        typeIntroMessage("Happy Girlfriend's Day to someone very special to me. I know you're not my girlfriend yet, but I still wanted to make this little surprise just for you.", finishIntroSequence);
      }, 2600);
      return;
    }

    photos[revealIndex].classList.add('is-visible');
    revealIndex += 1;
    window.setTimeout(revealNextPhoto, 320);
  };

  revealNextPhoto();
}

// If she's coming back from a content page ("Back to menu"), skip straight
// to the menu instead of replaying the whole intro/passcode/question flow.
if (window.location.hash === '#menu') {
  if (introOverlay) introOverlay.classList.add('hidden');
  showScreen(menuScreen);
} else {
  runIntroSequence();
}

// Passcode keypad handling (4-digit numeric)
let enteredDigits = [];
const MAX_DIGITS = 4;

function updatePasscodeDisplay() {
  if (!passcodeDisplay) return;
  const slots = passcodeDisplay.querySelectorAll('.digit');
  slots.forEach((el, i) => {
    if (enteredDigits[i]) {
      el.textContent = '❤';
      el.classList.add('filled');
    } else {
      el.textContent = '\u00A0';
      el.classList.remove('filled');
    }
  });
}

function clearPasscodeFeedback() {
  if (passcodeMessage) passcodeMessage.textContent = '';
}

function submitPasscodeIfComplete() {
  if (enteredDigits.length !== MAX_DIGITS) return;
  const value = enteredDigits.join('');
  if (value === correctPasscode) {
    if (passcodeMessage) {
      passcodeMessage.textContent = 'Correct Baby!!';
      passcodeMessage.classList.remove('error');
    }
    setTimeout(() => showScreen(questionScreen), 500);
  } else {
    if (passcodeMessage) {
      passcodeMessage.textContent = 'Incorrect code try again 💖';
      passcodeMessage.classList.add('error');
    }
    if (passcodeDisplay) passcodeDisplay.classList.add('shake');
    setTimeout(() => {
      if (passcodeDisplay) passcodeDisplay.classList.remove('shake');
      enteredDigits = [];
      updatePasscodeDisplay();
      clearPasscodeFeedback();
    }, 900);
  }
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.num-btn');
  if (!btn) return;
  const isDel = btn.classList.contains('del');
  const val = btn.dataset && btn.dataset.value ? btn.dataset.value : btn.textContent.trim();
  if (isDel) {
    enteredDigits.pop();
    updatePasscodeDisplay();
    clearPasscodeFeedback();
  } else {
    if (enteredDigits.length < MAX_DIGITS) {
      if (!/^[0-9]$/.test(val)) return;
      enteredDigits.push(val);
      updatePasscodeDisplay();
      submitPasscodeIfComplete();
    }
  }
});

if (yesBtn) yesBtn.addEventListener('click', () => showScreen(yesScreen));
if (noBtn) noBtn.addEventListener('click', () => showScreen(noScreen));
if (goBackBtn) goBackBtn.addEventListener('click', () => showScreen(questionScreen));
if (proceedBtn) proceedBtn.addEventListener('click', () => showScreen(menuScreen));

// Background starfield (visible behind every index.html screen)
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

// Image rain: spawn many small image tiles that drift down in an infinite loop
(function createImageRain() {
  const layer = document.getElementById('image-rain');
  if (!layer) return;

  const rainImages = [
    'pages/images/rain1.jpg',
    'pages/images/rain2.jpg', 
    'pages/images/rain3.jpg',
    'pages/images/rain4.jpg',
    'pages/images/rain5.jpg',
    'pages/images/b1.jpg',
    'pages/images/b2.jpg',
    'pages/images/b3.jpg',
    'pages/images/b4.jpg',
    'pages/images/b5.jpg',
    'pages/images/b6.jpg',
    'pages/images/b7.jpg',
    'pages/images/b8.jpg',
    'pages/images/b9.jpg',
    'pages/images/b10.jpg',
  ];

  const count = 28;
  for (let i = 0; i < count; i += 1) {
    const img = document.createElement('img');
    img.className = 'rain-item';
    img.src = rainImages[Math.floor(Math.random() * rainImages.length)];
    const size = Math.floor(28 + Math.random() * 60);
    img.style.width = `${size}px`;
    img.style.height = `${size}px`;
    img.style.left = `${Math.random() * 100}%`;
    img.style.top = `${-Math.random() * 120}%`;
    img.style.animationDuration = `${6 + Math.random() * 10}s`;
    img.style.animationDelay = `${-Math.random() * 10}s`;
    img.style.opacity = `${0.6 + Math.random() * 0.4}`;
    layer.appendChild(img);
  }
})();