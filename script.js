// Balloon Pop is kept in one small game object so its timers are easy to manage.
const GAME_LENGTH = 30;
const BALLOON_COLORS = ['#ff6484', '#ffb347', '#6cbdff', '#9c78ff', '#42d6b0', '#ff79c6'];
const BEST_SCORE_KEY = 'balloonPopBestScore';

const elements = {
  area: document.querySelector('#play-area'),
  score: document.querySelector('#score'),
  time: document.querySelector('#time'),
  best: document.querySelector('#best-score'),
  startScreen: document.querySelector('#start-screen'),
  endScreen: document.querySelector('#end-screen'),
  startButton: document.querySelector('#start-button'),
  againButton: document.querySelector('#again-button'),
  finalScore: document.querySelector('#final-score'),
  bestMessage: document.querySelector('#best-message'),
  hint: document.querySelector('#game-hint'),
  soundButton: document.querySelector('#sound-button'),
  timerStat: document.querySelector('.timer-stat')
};

const game = {
  score: 0,
  secondsLeft: GAME_LENGTH,
  spawnTimer: null,
  clockTimer: null,
  running: false,
  soundOn: true,
  audioContext: null
};

// localStorage remembers this number after the browser is closed or refreshed.
function readBestScore() {
  try {
    return Number(localStorage.getItem(BEST_SCORE_KEY)) || 0;
  } catch (error) {
    return 0; // The game still works if browser storage is disabled.
  }
}

function saveBestScore(score) {
  try {
    localStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch (error) {
    // Saving is optional, so ignore storage errors and keep playing.
  }
}

function updateBestScore() {
  elements.best.textContent = readBestScore();
}

function startGame() {
  // Clear old timers and balloons first, so a restart never makes duplicate loops.
  stopTimers();
  clearBalloons();
  game.score = 0;
  game.secondsLeft = GAME_LENGTH;
  game.running = true;
  elements.score.textContent = game.score;
  elements.time.textContent = game.secondsLeft;
  elements.timerStat.classList.remove('urgent');
  elements.startScreen.hidden = true;
  elements.endScreen.hidden = true;
  elements.hint.textContent = 'Pop as many as you can before time runs out!';

  // Audio begins only after the player presses Start Game or Play Again.
  prepareAudio();
  spawnBalloon();
  game.spawnTimer = window.setInterval(spawnBalloon, 720);
  game.clockTimer = window.setInterval(tick, 1000);
}

function stopTimers() {
  window.clearInterval(game.spawnTimer);
  window.clearInterval(game.clockTimer);
  game.spawnTimer = null;
  game.clockTimer = null;
}

function clearBalloons() {
  elements.area.querySelectorAll('.balloon, .pop-label').forEach((item) => item.remove());
}

function spawnBalloon() {
  if (!game.running) return;

  const balloon = document.createElement('button');
  balloon.type = 'button';
  balloon.className = 'balloon';
  balloon.setAttribute('aria-label', 'Pop balloon');
  const color = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)];
  const duration = 4.4 + Math.random() * 3.2;
  const left = Math.random() * 88 + 4;
  balloon.style.setProperty('--balloon-color', color);
  balloon.style.setProperty('--float-duration', `${duration}s`);
  balloon.style.left = `${left}%`;

  // Pointer events cover a mouse click, pen, and a finger tap without double scoring.
  balloon.addEventListener('pointerdown', popBalloon, { once: true });
  balloon.addEventListener('animationend', () => balloon.remove(), { once: true });
  elements.area.append(balloon);
}

function popBalloon(event) {
  if (!game.running) return;
  const balloon = event.currentTarget;
  if (balloon.classList.contains('popping')) return;
  balloon.classList.add('popping');
  balloon.setAttribute('aria-label', 'Popped');
  game.score += 1;
  elements.score.textContent = game.score;
  showPopLabel(balloon);
  playPopSound();
  window.setTimeout(() => balloon.remove(), 190);
}

function showPopLabel(balloon) {
  const areaBox = elements.area.getBoundingClientRect();
  const balloonBox = balloon.getBoundingClientRect();
  const label = document.createElement('span');
  label.className = 'pop-label';
  label.textContent = '+1';
  label.style.left = `${balloonBox.left - areaBox.left + balloonBox.width / 2}px`;
  label.style.top = `${balloonBox.top - areaBox.top}px`;
  elements.area.append(label);
  window.setTimeout(() => label.remove(), 700);
}

function tick() {
  if (!game.running) return;
  game.secondsLeft -= 1;
  elements.time.textContent = game.secondsLeft;
  if (game.secondsLeft <= 5) elements.timerStat.classList.add('urgent');
  if (game.secondsLeft <= 0) endGame();
}

function endGame() {
  if (!game.running) return;
  game.running = false;
  stopTimers();
  clearBalloons();
  const oldBest = readBestScore();
  const isNewBest = game.score > oldBest;
  if (isNewBest) saveBestScore(game.score);
  updateBestScore();
  elements.finalScore.textContent = game.score;
  elements.bestMessage.textContent = isNewBest ? 'New best score! 🎉' : `Best score: ${readBestScore()}`;
  elements.endScreen.hidden = false;
  elements.hint.textContent = 'Round complete — ready for another?';
}

function prepareAudio() {
  if (!game.soundOn || game.audioContext) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (AudioContextClass) game.audioContext = new AudioContextClass();
}

function playPopSound() {
  if (!game.soundOn || !game.audioContext) return;
  const context = game.audioContext;
  if (context.state === 'suspended') context.resume();
  const oscillator = context.createOscillator();
  const volume = context.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(620, context.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(180, context.currentTime + 0.11);
  volume.gain.setValueAtTime(0.12, context.currentTime);
  volume.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.12);
  oscillator.connect(volume);
  volume.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.13);
}

function toggleSound() {
  game.soundOn = !game.soundOn;
  elements.soundButton.textContent = game.soundOn ? '🔊 Sound on' : '🔇 Sound off';
  elements.soundButton.setAttribute('aria-pressed', String(!game.soundOn));
  elements.soundButton.setAttribute('aria-label', game.soundOn ? 'Turn sound off' : 'Turn sound on');
  if (game.soundOn && game.running) prepareAudio();
}

elements.startButton.addEventListener('click', startGame);
elements.againButton.addEventListener('click', startGame);
elements.soundButton.addEventListener('click', toggleSound);
updateBestScore();
