const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapsList = document.getElementById('laps');

let startTime = 0;
let elapsed = 0;
let timerInterval = null;
let running = false;

function formatTime(ms) {
  const centiseconds = Math.floor((ms % 1000) / 10);
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const hours = Math.floor(ms / (1000 * 60 * 60));
  return (
    (hours < 10 ? '0' : '') + hours + ':' +
    (minutes < 10 ? '0' : '') + minutes + ':' +
    (seconds < 10 ? '0' : '') + seconds + '.' +
    (centiseconds < 10 ? '0' : '') + centiseconds
  );
}

function updateDisplay() {
  display.textContent = formatTime(elapsed);
}

function start() {
  if (!running) {
    running = true;
    startTime = Date.now() - elapsed;
    timerInterval = setInterval(() => {
      elapsed = Date.now() - startTime;
      updateDisplay();
    }, 10);
  }
}

function pause() {
  if (running) {
    running = false;
    clearInterval(timerInterval);
  }
}

function reset() {
  running = false;
  clearInterval(timerInterval);
  elapsed = 0;
  updateDisplay();
  lapsList.innerHTML = '';
}

function lap() {
  if (running) {
    const li = document.createElement('li');
    li.textContent = formatTime(elapsed);
    lapsList.appendChild(li);
  }
}

startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', lap);

updateDisplay();
