const TOTAL_TICKETS = 1618;
const STORAGE_KEY = 'rifa_nueva_libertad_vestuario_2027_v1';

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
  { start: 1061, end: 1130, name: 'YANKO' }, // Ajustado de 1061 al 1030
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

let selectedNum = null;
let drawTempEliminated = [];
let state = loadState();

function applyPresetTickets(ticketsObj, manualEdits = {}) {
  PRESET_RANGES.forEach(item => {
    if (Array.isArray(item.tickets)) {
      item.tickets.forEach(num => {
        if (!ticketsObj[num] && !manualEdits[num]) {
          ticketsObj[num] = { name: item.name, phone: '' };
        }
      });
    } else {
      for (let i = item.start; i <= item.end; i++) {
        if (!ticketsObj[i] && !manualEdits[i]) {
          ticketsObj[i] = { name: item.name, phone: '' };
        }
      }
    }
  });
}

function loadState() {
  const fallback = {
    tickets: {},
    manualReleased: {},
    excluded: [],
    winners: [],
    prizes: [...DEFAULT_PRIZES],
    currentPrizeIndex: 0
  };
  applyPresetTickets(fallback.tickets, fallback.manualReleased);

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const merged = {
      tickets: parsed.tickets || {},
      manualReleased: parsed.manualReleased || {},
      excluded: Array.isArray(parsed.excluded) ? parsed.excluded : [],
      winners: Array.isArray(parsed.winners) ? parsed.winners : [],
      prizes: Array.isArray(parsed.prizes) && parsed.prizes.length ? parsed.prizes : [...DEFAULT_PRIZES],
      currentPrizeIndex: Number.isInteger(parsed.currentPrizeIndex) ? parsed.currentPrizeIndex : 0
    };
    applyPresetTickets(merged.tickets, merged.manualReleased);
    return merged;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getBlockedNumbers() {
  const winnerNums = state.winners.map(w => w.number);
  return new Set([...state.excluded, ...winnerNums, ...drawTempEliminated]);
}

function getEligiblePool() {
  const blocked = getBlockedNumbers();
  const pool = [];
  for (let i = 1; i <= TOTAL_TICKETS; i++) {
    if (state.tickets[i] && state.tickets[i].name && !blocked.has(i)) {
      pool.push(i);
    }
  }
  return pool;
}

function selectTicket(num) {
  selectedNum = num;
  const startEl = document.getElementById('range-start');
  const endEl = document.getElementById('range-end');
  const nameEl = document.getElementById('buyer-name');
  const phoneEl = document.getElementById('buyer-phone');

  if (startEl) startEl.value = num;
  if (endEl) endEl.value = num;
  if (nameEl) nameEl.value = state.tickets[num]?.name || '';
  if (phoneEl) phoneEl.value = state.tickets[num]?.phone || '';
  if (nameEl) nameEl.focus();
}

function saveTicketRange() {
  const start = parseInt(document.getElementById('range-start')?.value, 10);
  const endRaw = parseInt(document.getElementById('range-end')?.value, 10);
  const end = Number.isNaN(endRaw) ? start : endRaw;
  const name = (document.getElementById('buyer-name')?.value || '').trim();
  const phone = (document.getElementById('buyer-phone')?.value || '').trim();

  if (Number.isNaN(start) || start < 1 || start > TOTAL_TICKETS || end < 1 || end > TOTAL_TICKETS) {
    return alert(`Ingresa un rango válido entre 1 y ${TOTAL_TICKETS}.`);
  }
  if (!name) return alert('Ingresa el nombre del dueño o participante.');

  const from = Math.min(start, end);
  const to = Math.max(start, end);

  for (let i = from; i <= to; i++) {
    state.tickets[i] = { name, phone };
    delete state.manualReleased[i];
  }

  saveState();
  renderAll();
}

function releaseTicketRange() {
  const start = parseInt(document.getElementById('range-start')?.value, 10);
  const endRaw = parseInt(document.getElementById('range-end')?.value, 10);
  const end = Number.isNaN(endRaw) ? start : endRaw;

  if (Number.isNaN(start) || start < 1 || start > TOTAL_TICKETS || end < 1 || end > TOTAL_TICKETS) {
    return alert(`Ingresa un rango válido entre 1 y ${TOTAL_TICKETS}.`);
  }

  const from = Math.min(start, end);
  const to = Math.max(start, end);

  for (let i = from; i <= to; i++) {
    delete state.tickets[i];
    state.manualReleased[i] = true;
    state.excluded = state.excluded.filter(n => n !== i);
  }

  const nameEl = document.getElementById('buyer-name');
  const phoneEl = document.getElementById('buyer-phone');
  if (nameEl) nameEl.value = '';
  if (phoneEl) phoneEl.value = '';

  saveState();
  renderAll();
}

function drawNextAttempt() {
  if (state.winners.length >= state.prizes.length) {
    return alert('Ya se sortearon los 10 premios.');
  }

  const pool = getEligiblePool();
  if (pool.length === 0) {
    return alert('No quedan boletos disponibles para sortear.');
  }

  const idx = Math.floor(Math.random() * pool.length);
  const picked = pool[idx];
  const attemptNumber = drawTempEliminated.length + 1;

  const displayEl = document.getElementById('draw-display');
  const statusEl = document.getElementById('draw-status');
  const owner = state.tickets[picked]?.name || 'Sin nombre';

  if (attemptNumber < 3) {
    drawTempEliminated.push(picked);
    state.excluded.push(picked);
    if (displayEl) displayEl.textContent = `#${picked} (Eliminado ${attemptNumber}/2)`;
    if (statusEl) statusEl.textContent = `Intento ${attemptNumber}: #${picked} (${owner}) eliminado. Falta ${3 - attemptNumber} para ganador.`;
  } else {
    const prizeName = state.prizes[state.currentPrizeIndex] || `Premio ${state.winners.length + 1}`;
    state.winners.push({
      prize: prizeName,
      number: picked,
      name: owner,
      eliminatedInRound: [...drawTempEliminated]
    });
    state.currentPrizeIndex = Math.min(state.currentPrizeIndex + 1, state.prizes.length - 1);
    drawTempEliminated = [];

    if (displayEl) displayEl.textContent = `GANADOR #${picked}`;
    if (statusEl) statusEl.textContent = `${prizeName}: #${picked} — ${owner}`;
  }

  saveState();
  renderAll();
}

function resetRaffleDraw() {
  if (!confirm('¿Reiniciar sorteos y ganadores (manteniendo los boletos asignados)?')) return;
  drawTempEliminated = [];
  state.excluded = [];
  state.winners = [];
  state.currentPrizeIndex = 0;
  saveState();
  renderAll();
}

function renderGrid() {
  const grid = document.getElementById('tickets-grid');
  if (!grid) return;

  const filter = (document.getElementById('search-input')?.value || '').trim().toLowerCase();
  const winnerSet = new Set(state.winners.map(w => w.number));
  const excludedSet = new Set(state.excluded);

  const frag = document.createDocumentFragment();
  for (let i = 1; i <= TOTAL_TICKETS; i++) {
    const ticket = state.tickets[i];
    const label = ticket ? `${i} ${ticket.name}` : `${i} libre`;
    if (filter && !label.toLowerCase().includes(filter)) continue;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ticket-btn';
    if (winnerSet.has(i)) btn.classList.add('winner');
    else if (excludedSet.has(i)) btn.classList.add('excluded');
    else if (ticket) btn.classList.add('taken');
    if (selectedNum === i) btn.classList.add('selected');

    btn.textContent = i;
    btn.title = ticket ? `#${i} — ${ticket.name}` : `#${i} — Disponible`;
    btn.onclick = () => selectTicket(i);
    frag.appendChild(btn);
  }

  grid.innerHTML = '';
  grid.appendChild(frag);
}

function renderSummary() {
  const assignedCount = Object.values(state.tickets).filter(t => t && t.name).length;
  const statsEl = document.getElementById('stats-summary');
  if (statsEl) {
    statsEl.textContent = `Asignados: ${assignedCount} / ${TOTAL_TICKETS} | Excluidos: ${state.excluded.length} | Ganadores: ${state.winners.length}/${state.prizes.length}`;
  }

  const prizeEl = document.getElementById('current-prize');
  if (prizeEl) {
    prizeEl.textContent = state.winners.length >= state.prizes.length
      ? 'Sorteo completado'
      : state.prizes[state.currentPrizeIndex];
  }

  const winnersList = document.getElementById('winners-list');
  if (winnersList) {
    winnersList.innerHTML = state.winners
      .map(w => `<li><strong>${w.prize}:</strong> #${w.number} — ${w.name}</li>`)
      .join('');
  }
}

function renderAll() {
  renderSummary();
  renderGrid();
}

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.addEventListener('input', renderGrid);
  renderAll();
});
