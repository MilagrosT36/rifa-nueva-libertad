const TOTAL_TICKETS = 1618;
const STORAGE_KEY = 'rifa_nueva_libertad_live_v1';

const DEFAULT_PRIZES = [
  '1. Televisor',
  '2. Refrigeradora',
  '3. Tablet',
  '4. Premio 4',
  '5. Premio 5',
  '6. Premio 6',
  '7. Premio 7',
  '8. Premio 8',
  '9. Premio 9',
  '10. Premio 10'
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
    rounds: DEFAULT_PRIZES.map(() => ({ discarded: [], winner: null }))
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fresh;
    const parsed = JSON.parse(raw);
    return {
      excluded: Array.isArray(parsed.excluded) ? parsed.excluded : [],
      rounds: Array.isArray(parsed.rounds) && parsed.rounds.length === DEFAULT_PRIZES.length
        ? parsed.rounds
        : fresh.rounds
    };
  } catch {
    return fresh;
  }
}

let drawState = loadDrawState();

function saveDrawState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(drawState));
}

function getEligiblePool() {
  const blocked = new Set(drawState.excluded);
  return Object.keys(TICKETS)
    .map(Number)
    .filter(num => !blocked.has(num));
}

function startPrizeDraw(prizeIndex) {
  const round = drawState.rounds[prizeIndex];
  if (round.winner) return;

  const pool = getEligiblePool();
  if (pool.length === 0) {
    alert('No quedan boletos disponibles para sortear.');
    return;
  }

  const picked = pool[Math.floor(Math.random() * pool.length)];
  const owner = TICKETS[picked];
  const attempt = round.discarded.length + 1;
  const statusEl = document.getElementById('live-status');

  drawState.excluded.push(picked);

  if (attempt < 3) {
    round.discarded.push({ number: picked, owner });
    statusEl.textContent = `${DEFAULT_PRIZES[prizeIndex]} — Extracción ${attempt}/3 descartada: #${picked} (${owner}).`;
  } else {
    round.winner = { number: picked, owner };
    statusEl.textContent = `¡GANADOR de ${DEFAULT_PRIZES[prizeIndex]}! Boleto #${picked} — ${owner}.`;
  }

  saveDrawState();
  render();
}

function resetDrawOnly() {
  if (!confirm('¿Reiniciar todos los sorteos y ganadores?')) return;
  localStorage.removeItem(STORAGE_KEY);
  drawState = loadDrawState();
  document.getElementById('live-status').textContent = 'Sorteo reiniciado. Listo para empezar.';
  render();
}

function render() {
  const grid = document.getElementById('prizes-grid');
  const badge = document.getElementById('pool-badge');
  const pool = getEligiblePool();
  badge.textContent = `En juego: ${pool.length}`;

  grid.innerHTML = DEFAULT_PRIZES.map((prize, idx) => {
    const round = drawState.rounds[idx];
    const discardedHtml = round.discarded.length
      ? `<p class="discarded">Descartados: ${round.discarded.map(d => `#${d.number} (${d.owner})`).join(', ')}</p>`
      : `<p class="discarded">Descartados: ninguno</p>`;

    const winnerHtml = round.winner
      ? `<div class="winner-box">Ganador: <strong>#${round.winner.number}</strong> — ${round.winner.owner}</div>`
      : `<div class="winner-box pending">Extracciones: ${round.discarded.length}/3</div>`;

    const btnLabel = round.winner
      ? 'Sorteado'
      : round.discarded.length === 0
        ? 'Iniciar rifa'
        : `Siguiente extracción (${round.discarded.length + 1}/3)`;

    return `
      <article class="prize-card ${round.winner ? 'is-done' : ''}">
        <h3>${prize}</h3>
        ${winnerHtml}
        ${discardedHtml}
        <button type="button" class="btn-primary" ${round.winner ? 'disabled' : ''} onclick="startPrizeDraw(${idx})">
          ${btnLabel}
        </button>
      </article>
    `;
  }).join('');
}

document.getElementById('reset-draw-btn').addEventListener('click', resetDrawOnly);
render();
