const TOTAL = 10;
const STORAGE_KEY = 'foundWolves';

let saved = localStorage.getItem(STORAGE_KEY);
let found = saved ? saved.split(',') : [];

const counter = document.getElementById('counter');
const bigCounter = document.getElementById('bigCounter');
const finishButton = document.getElementById('finishButton');
const counterBox = document.querySelector('.counter');
const victory = document.getElementById('victory');

function updateCounters() {
  const text = found.length + ' / ' + TOTAL;
  counter.textContent = text;

  if (bigCounter) {
    bigCounter.textContent = text;
  }
  if (finishButton) {
    finishButton.disabled = found.length < TOTAL;
  }
}

function saveFound() {
  localStorage.setItem(STORAGE_KEY, found.join(','));
}

const wolves = document.querySelectorAll('.wolf');

for (let i = 0; i < wolves.length; i++) {
  const wolf = wolves[i];

  if (found.includes(wolf.id)) {
    wolf.remove();
    continue;
  }

  wolf.onclick = function () {
    if (found.includes(wolf.id)) {
      return;
    }

    found.push(wolf.id);
    saveFound();
    updateCounters();
    wolf.classList.add('found');

    if (found.length === TOTAL) {
      victory.classList.add('show');
    }
  };
}

if (finishButton) {
  finishButton.onclick = function () {
    victory.classList.add('show');
  };
}

document.getElementById('closeVictory').onclick = function () {
  victory.classList.remove('show');
};

document.getElementById('resetButton').onclick = function () {
  const ok = confirm('Restart the quest? All found wolves will be lost.');
  if (ok) {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }
};

updateCounters();

const snow = document.getElementById('snow');

for (let i = 0; i < 100; i++) {
  const flake = document.createElement('div');
  flake.className = 'snowflake';

  const size = Math.random() * 4 + 2;
  flake.style.width = size + 'px';
  flake.style.height = size + 'px';
  flake.style.left = Math.random() * 100 + '%';
  flake.style.animationDuration = Math.random() * 8 + 8 + 's';
  flake.style.animationDelay = '-' + Math.random() * 16 + 's';

  snow.append(flake);
}