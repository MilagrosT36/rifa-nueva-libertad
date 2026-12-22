const TOTAL_TICKETS = 1618;
const STORAGE_KEY = 'rifa_nueva_libertad_live_v3';

const PRIZES = [
  { name: 'Televisor', img: 'assets/prizes/televisor.png' },
  { name: 'Frigobar', img: 'assets/prizes/frigobar.png' },
  { name: 'Tablet', img: 'assets/prizes/tablet.png' },
  { name: 'Parlante', img: 'assets/prizes/parlante.png' },
  { name: 'Bicicleta', img: 'assets/prizes/bicicleta.png' },
  { name: 'Saco de Arroz 50 kg', img: 'assets/prizes/arroz.png' },
  { name: 'Saco de Azúcar 50 kg', img: 'assets/prizes/azucar.png' },
  { name: 'Tabla de Leche', img: 'assets/prizes/leche.png' },
  { name: 'Whisky Black', img: 'assets/prizes/whisky.png' },
  { name: 'Premio Sorpresa', img: 'assets/prizes/sorpresa.png' }
];

const PRESET_RANGES = [
  { start: 1, end: 15, name: 'ANDREA BENEL' },
  { start: 16, end: 30, name: 'ALEJANDRA VARGAS' },
  { tickets: [31, 32, 33, 40], name: 'ALESSANDRA' },
  { tickets: [41, 42, 43, 44], name: 'VALERIA KIDS' },
  { start: 46, end: 60, name: 'ALEX' },
  { start: 61, end: 75, name: 'IVONNE' },
  { start: 76, end: 90, name: 'ANDREA LEONARDO' },
  { start: 91, end: 105, name: 'ANGEL PARIN' },
  { start: 106, end: 120, name: 'CHAVESTA' },
  { start: 121, end: 135, name: 'ANGIE' },
  { start: 136, end: 150, name: 'ANTONY LOYOLA' },
  { start: 151, end: 165, name: 'AYELEN' },
  { start: 166, end: 180, name: 'BRYAN' },
  { start: 181, end: 195, name: 'CALEF' },
  { start: 196, end: 210, name: 'CAMILA MOLLEDA' },
  { start: 211, end: 225, name: 'CAREN' },
  { start: 226, end: 235, name: 'CLAUDIA VASQUEZ' },
  { start: 236, end: 240, name: 'LIZ DILLON' },
  { start: 241, end: 255, name: 'DAVID' },
  { start: 256, end: 270, name: 'DAYANA' },
  { start: 271, end: 285, name: 'EDUARDO GONZALES' },
  { start: 286, end: 300, name: 'ERNESTO' },
  { start: 301, end: 315, name: 'JESUS Y YAZMIN' },
  { start: 316, end: 330, name: 'FABRICIO TRUJILLO' },
  { start: 331, end: 345, name: 'FABRIZZIO CHULLI' },
  { start: 346, end: 360, name: 'HILARY' },
  { start: 361, end: 370, name: 'HILDA QUISPE' },
  { start: 371, end: 375, name: 'LIZ DILLON' },
  { start: 376, end: 390, name: 'JALINE' },
  { start: 391, end: 405, name: 'JHON ANYOSA' },
  { start: 406, end: 420, name: 'JHONATHAN' },
  { start: 421, end: 435, name: 'JORGITO' },
  { start: 436, end: 450, name: 'JOSUE' },
  { start: 451, end: 465, name: 'KATUYSKA' },
  { start: 466, end: 480, name: 'KATHERINE' },
  { start: 481, end: 495, name: 'KIARA' },
  { start: 496, end: 510, name: 'LEONEL' },
  { start: 511, end: 525, name: 'LESLY' },
  { start: 526, end: 540, name: 'LOURDES' },
  { start: 541, end: 555, name: 'MATIAS' },
  { start: 556, end: 570, name: 'MEILIN' },
  { start: 571, end: 585, name: 'MICAELA' },
  { start: 586, end: 600, name: 'MICOL' },
  { start: 601, end: 615, name: 'MAIKY' },
  { start: 616, end: 630, name: 'MARIANA' },
  { start: 631, end: 645, name: 'MILAGROS' },
  { start: 646, end: 660, name: 'ROSA LAVI' },
  { start: 661, end: 675, name: 'VALERIA' },
  { start: 676, end: 690, name: 'VICTOR' },
  { start: 691, end: 705, name: 'WHASLI' },
  { start: 706, end: 720, name: 'YAZID' },
  { start: 721, end: 735, name: 'JHON HUAYRE' },
  { start: 736, end: 750, name: 'KEYSSI' },

  // Adicionales
  { start: 1001, end: 1060, name: 'FABRIZZIO CHULLI' },
  { start: 1061, end: 1130, name: 'YANKO' },
  { start: 1131, end: 1230, name: 'VALERIA' },
  { start: 1231, end: 1290, name: 'MOISES' },
  { start: 1291, end: 1335, name: 'VALERIA' },
  { start: 1336, end: 1350, name: 'MARIANA' },
  { start: 1351, end: 1390, name: 'MOISES' },
  { start: 1391, end: 1455, name: 'NAHIARA' },
  { start: 1456, end: 1520, name: 'LIZ DILLON' },
  { start: 1521, end: 1550, name: 'FABRIZZIO CHULLI' },
  { start: 1551, end: 1562, name: 'MOISES' },
  { start: 1563, end: 1600, name: 'LIZ DILLON' },
  { start: 1601, end: 1618, name: 'MOISES' }
];

function buildTicketsMap() {
  const map = {};
  PRESET_RANGES.forEach(item => {
    if (Array.isArray(item.tickets)) {
      item.tickets.forEach(num => {
        if (num >= 1 && num <= TOTAL_TICKETS) map[num] = item.name;
      });
    } else {
      for (let i = item.start; i <= item.end; i++) {
        if (i >= 1 && i <= TOTAL_TICKETS) map[i] = item.name;
      }
    }
  });
  return map;
}

const TICKETS = buildTicketsMap();

function loadDrawState() {
  const fresh = {
    excluded: [],
    rounds: PRIZES.map(() => ({ discarded: [], winner: null }))
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fresh;
    const parsed = JSON.parse(raw);
    return {
      excluded: Array.isArray(parsed.excluded) ? parsed.excluded : [],
      rounds: Array.isArray(parsed.rounds) && parsed.rounds.length === PRIZES.length
        ? parsed.rounds
        : fresh.rounds
    };
  } catch {
    return fresh;
  }
}

let drawState = loadDrawState();
let activePrizeIndex = null;
let isSpinning = false;
let spinTimer = null;

function saveDrawState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(drawState));
}

function getEligiblePool() {
  const blocked = new Set(drawState.excluded);
  return Object.keys(TICKETS)
    .map(Number)
    .filter(num => !blocked.has(num));
}

function formatEntry(entry) {
  return entry ? `#${entry.number} — ${entry.owner}` : '—';
}

function renderGrid() {
  const grid = document.getElementById('prizes-grid');

  grid.innerHTML = PRIZES.map((prize, idx) => {
    const round = drawState.rounds[idx];
    const btnText = round.winner
      ? 'Ver resultados'
      : round.discarded.length > 0
        ? `Continuar (${round.discarded.length}/3)`
        : 'Sortear';

    return `
      <article class="prize-card ${round.winner ? 'is-done' : ''}" data-prize-idx="${idx}">
        <div class="prize-img-wrap" style="display:none">
          <img
            src="${prize.img}"
            alt="${prize.name}"
            loading="eager"
            decoding="async"
            onload="this.closest('.prize-img-wrap').style.display='flex'"
            onerror="this.closest('.prize-img-wrap').style.display='none'"
          >
        </div>
        <h3>${prize.name}</h3>
        <button type="button" class="btn-primary card-sortear-btn" onclick="openPrizeModal(${idx})">
          ${btnText}
        </button>
      </article>
    `;
  }).join('');
}

function updateCardState(idx) {
  const card = document.querySelector(`.prize-card[data-prize-idx="${idx}"]`);
  if (!card) return;
  const round = drawState.rounds[idx];
  const btn = card.querySelector('.card-sortear-btn');

  card.classList.toggle('is-done', Boolean(round.winner));
  if (btn) {
    btn.textContent = round.winner
      ? 'Ver resultados'
      : round.discarded.length > 0
        ? `Continuar (${round.discarded.length}/3)`
        : 'Sortear';
  }
}

function setModalPrizeImage(prize) {
  const imgEl = document.getElementById('modal-prize-img');
  if (!imgEl) return;

  if (imgEl.dataset.loadedSrc === prize.img && imgEl.complete && imgEl.naturalWidth > 0) {
    imgEl.style.display = 'block';
    return;
  }

  imgEl.style.display = 'none';
  imgEl.onload = () => {
    imgEl.dataset.loadedSrc = prize.img;
    imgEl.style.display = 'block';
  };
  imgEl.onerror = () => {
    delete imgEl.dataset.loadedSrc;
    imgEl.style.display = 'none';
  };
  imgEl.alt = prize.name;
  imgEl.src = prize.img;
}

function updateModalUI() {
  if (activePrizeIndex === null) return;
  const prize = PRIZES[activePrizeIndex];
  const round = drawState.rounds[activePrizeIndex];

  setModalPrizeImage(prize);

  document.getElementById('modal-prize-title').textContent = prize.name;
  document.getElementById('modal-disc-1').textContent = formatEntry(round.discarded[0]);
  document.getElementById('modal-disc-2').textContent = formatEntry(round.discarded[1]);
  document.getElementById('modal-winner').textContent = formatEntry(round.winner);

  const stepEl = document.getElementById('modal-step-text');
  const spinBtn = document.getElementById('spin-btn');
  const boxEl = document.getElementById('roulette-box');
  const numEl = document.getElementById('roulette-num');
  const ownerEl = document.getElementById('roulette-owner');

  boxEl.classList.remove('spinning', 'is-discarded', 'is-winner');

  if (round.winner) {
    stepEl.textContent = 'Resultado final';
    numEl.textContent = `#${round.winner.number}`;
    ownerEl.textContent = round.winner.owner;
    boxEl.classList.add('is-winner');
    spinBtn.textContent = 'Completado';
    spinBtn.disabled = true;
  } else {
    const nextAttempt = round.discarded.length + 1;
    stepEl.textContent = `Extracción ${nextAttempt} de 3`;
    spinBtn.textContent = nextAttempt < 3
      ? `Girar (${nextAttempt}/3)`
      : 'Girar (3/3)';
    spinBtn.disabled = isSpinning;

    if (!isSpinning && round.discarded.length > 0) {
      const last = round.discarded[round.discarded.length - 1];
      numEl.textContent = `#${last.number}`;
      ownerEl.textContent = last.owner;
      boxEl.classList.add('is-discarded');
    } else if (!isSpinning) {
      numEl.textContent = '---';
      ownerEl.textContent = 'Presiona para girar';
    }
  }
}

function openPrizeModal(idx) {
  if (isSpinning) return;
  activePrizeIndex = idx;
  updateModalUI();
  document.getElementById('draw-modal').classList.remove('hidden');
}

function closePrizeModal() {
  if (isSpinning) return;
  const closedIdx = activePrizeIndex;
  activePrizeIndex = null;
  document.getElementById('draw-modal').classList.add('hidden');
  if (closedIdx !== null) updateCardState(closedIdx);
}

function spinActivePrize() {
  if (isSpinning || activePrizeIndex === null) return;
  const prizeIdx = activePrizeIndex;
  const round = drawState.rounds[prizeIdx];
  if (round.winner) return;

  const pool = getEligiblePool();
  if (pool.length === 0) {
    alert('No quedan boletos disponibles para sortear.');
    return;
  }

  isSpinning = true;
  const picked = pool[Math.floor(Math.random() * pool.length)];
  const owner = TICKETS[picked];
  const attempt = round.discarded.length + 1;

  const boxEl = document.getElementById('roulette-box');
  const numEl = document.getElementById('roulette-num');
  const ownerEl = document.getElementById('roulette-owner');
  const spinBtn = document.getElementById('spin-btn');

  spinBtn.disabled = true;
  boxEl.classList.remove('is-discarded', 'is-winner');
  boxEl.classList.add('spinning');

  let ticks = 0;
  const totalTicks = 40;
  clearInterval(spinTimer);
  spinTimer = setInterval(() => {
    const tempNum = pool[Math.floor(Math.random() * pool.length)];
    numEl.textContent = `#${tempNum}`;
    ownerEl.textContent = TICKETS[tempNum];
    ticks++;

    if (ticks >= totalTicks) {
      clearInterval(spinTimer);
      spinTimer = null;
      boxEl.classList.remove('spinning');
      drawState.excluded.push(picked);

      if (attempt < 3) {
        round.discarded.push({ number: picked, owner });
      } else {
        round.winner = { number: picked, owner };
      }

      saveDrawState();
      isSpinning = false;
      updateModalUI();
      updateCardState(prizeIdx);
    }
  }, 60);
}

function openWinnersModal() {
  const body = document.getElementById('winners-list-body');
  body.innerHTML = PRIZES.map((prize, idx) => {
    const round = drawState.rounds[idx];
    const winnerText = round.winner
      ? `#${round.winner.number} — ${round.winner.owner}`
      : 'Pendiente';

    return `
      <div class="winner-row ${round.winner ? 'has-winner' : ''}">
        <span class="winner-prize">${prize.name}</span>
        <span class="winner-ticket">${winnerText}</span>
      </div>
    `;
  }).join('');

  document.getElementById('winners-modal').classList.remove('hidden');
}

function closeWinnersModal() {
  document.getElementById('winners-modal').classList.add('hidden');
}

function resetDrawOnly() {
  if (isSpinning) return;
  if (!confirm('¿Reiniciar todos los sorteos y ganadores?')) return;
  localStorage.removeItem(STORAGE_KEY);
  drawState = loadDrawState();
  renderGrid();
}

document.getElementById('close-modal-btn').addEventListener('click', closePrizeModal);
document.getElementById('spin-btn').addEventListener('click', spinActivePrize);
document.getElementById('winners-list-btn').addEventListener('click', openWinnersModal);
document.getElementById('close-winners-btn').addEventListener('click', closeWinnersModal);
document.getElementById('reset-draw-btn').addEventListener('click', resetDrawOnly);

document.getElementById('draw-modal').addEventListener('click', e => {
  if (e.target.id === 'draw-modal') closePrizeModal();
});

document.getElementById('winners-modal').addEventListener('click', e => {
  if (e.target.id === 'winners-modal') closeWinnersModal();
});

renderGrid();
