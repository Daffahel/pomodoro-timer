// --- 1. Configuration ---
const MODES = {
  work: 25 * 60,   // 25 minutes in seconds
  break: 5 * 60    // 5 minutes in seconds
};

// --- 2. State ---
let currentMode = 'work';
let timeLeft = MODES.work;
let timerInterval = null;   // will hold our setInterval reference
let isRunning = false;
let sessionsCompleted = 0;

// --- 3. Grab DOM elements ---
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const sessionCountEl = document.getElementById('sessionCount');
const modeBtns = document.querySelectorAll('.mode-btn');

// --- 4. Display update function ---
function updateDisplay() {
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  // padStart(2, '0') turns "5" into "05"
  minutesEl.textContent = String(mins).padStart(2, '0');
  secondsEl.textContent = String(secs).padStart(2, '0');
}

// --- 5. Timer tick ---
function tick() {
  if (timeLeft > 0) {
    timeLeft--;
    updateDisplay();
  } else {
    // Timer reached zero
    clearInterval(timerInterval);
    isRunning = false;
    startBtn.textContent = 'Start';

    if (currentMode === 'work') {
      sessionsCompleted++;
      sessionCountEl.textContent = sessionsCompleted;
      alert('Work session done! Time for a break.');
      switchMode('break');
    } else {
      alert('Break over! Ready to work?');
      switchMode('work');
    }
  }
}

// --- 6. Start / Pause ---
function toggleTimer() {
  if (isRunning) {
    // Pause: clear the interval but keep timeLeft
    clearInterval(timerInterval);
    isRunning = false;
    startBtn.textContent = 'Resume';
  } else {
    // Start: run tick() every 1000ms (1 second)
    timerInterval = setInterval(tick, 1000);
    isRunning = true;
    startBtn.textContent = 'Pause';
  }
}

// --- 7. Reset ---
function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  startBtn.textContent = 'Start';
  timeLeft = MODES[currentMode];
  updateDisplay();
}

// --- 8. Switch mode (Work / Break) ---
function switchMode(mode) {
  currentMode = mode;
  timeLeft = MODES[mode];
  isRunning = false;
  clearInterval(timerInterval);
  startBtn.textContent = 'Start';
  updateDisplay();

  // Update active tab styling
  modeBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
}

// --- 9. Event listeners ---
startBtn.addEventListener('click', toggleTimer);
resetBtn.addEventListener('click', resetTimer);

modeBtns.forEach(btn => {
  btn.addEventListener('click', () => switchMode(btn.dataset.mode));
});

// --- 10. Initialize display ---
updateDisplay();