const TOTAL_TICKETS = 100;
const TICKET_PRICE = 10;
const STORAGE_KEY = 'rifa_nueva_libertad_v1';

const PRIZES = [
  '01 Televisor',
  '01 Frigobar',
  '01 Tablet',
  '01 Parlante',
  '01 Bicicleta',
  '01 Saco de arroz 50 kg',
  '01 Saco de azúcar 50 kg',
  '01 Tabla de leche',
  '01 Whisky Black',
  '01 Premio sorpresa'
];

let state = loadState();
let selectedNum = null;

function defaultState() {
  return {
    tickets: {},
    excluded: [],
    winners: {},
    currentPrizeIndex: 0,
    currentStep: 1,
    history: []
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function renderAll() {
  renderGrid();
  renderPrizes();
  renderHistory();
  updateDrawUI();
  updateStats();
}

function updateStats() {
  const soldCount = Object.keys(state.tickets).length;
  const excludedSet = new Set(state.excluded);
  const winnerNums = new Set(Object.values(state.winners).map(w => w.num));
  const activeCount = Object.keys(state.tickets)
    .map(Number)
    .filter(n => !excludedSet.has(n) && !winnerNums.has(n)).length;

  document.getElementById('total-count').textContent = TOTAL_TICKETS;
  document.getElementById('available-count').textContent = TOTAL_TICKETS - soldCount;
  document.getElementById('active-count').textContent = activeCount;
  document.getElementById('excluded-count').textContent = state.excluded.length;
  document.getElementById('revenue-pill').textContent =
    `Recaudado: S/ ${(soldCount * TICKET_PRICE).toFixed(2)}`;
}

function renderGrid() {
  const grid = document.getElementById('ticket-grid');
  grid.innerHTML = '';
  const excludedSet = new Set(state.excluded);
  const winnerNums = new Set(Object.values(state.winners).map(w => w.num));

  for (let i = 1; i <= TOTAL_TICKETS; i++) {
    const div = document.createElement('div');
    div.className = 'ticket';
    div.textContent = i.toString().padStart(2, '0');

    if (state.tickets[i]) {
      if (winnerNums.has(i)) {
        div.classList.add('winner');
        div.title = `Ganador - ${state.tickets[i].name}`;
      } else if (excludedSet.has(i)) {
        div.classList.add('eliminated');
        div.title = `Excluido - ${state.tickets[i].name}`;
      } else {
        div.classList.add('sold');
        div.title = `${state.tickets[i].name} ${state.tickets[i].phone || ''}`;
      }
    }

    div.onclick = () => selectTicket(i);
    grid.appendChild(div);
  }
}

function renderPrizes() {
  const bar = document.getElementById('prizes-bar');
  const select = document.getElementById('prize-select');
  bar.innerHTML = '';
  select.innerHTML = '';

  PRIZES.forEach((label, idx) => {
    const win = state.winners[idx];
    const chip = document.createElement('div');
    chip.className = `prize-chip ${idx === state.currentPrizeIndex ? 'active' : ''} ${win ? 'done' : ''}`;
    chip.innerHTML = `
      <strong>${idx + 1}. ${label}</strong>
      <small>${win ? `Ganador: #${String(win.num).padStart(2, '0')} (${win.name})` : 'Pendiente'}</small>
    `;
    chip.onclick = () => changePrize(idx);
    bar.appendChild(chip);

    const opt = document.createElement('option');
    opt.value = idx;
    opt.textContent = `${idx + 1}. ${label}${win ? ' ✓' : ''}`;
    if (idx === state.currentPrizeIndex) opt.selected = true;
    select.appendChild(opt);
  });
}

function changePrize(idx) {
  state.currentPrizeIndex = Number(idx);
  state.currentStep = 1;
  saveState();
  renderPrizes();
  updateDrawUI();
}

function selectTicket(num) {
  selectedNum = num;
  document.getElementById('selected-number').value = `Boleto #${String(num).padStart(2, '0')}`;
  document.getElementById('buyer-name').value = state.tickets[num]?.name || '';
  document.getElementById('buyer-phone').value = state.tickets[num]?.phone || '';
  document.getElementById('buyer-name').focus();
}

function saveTicket() {
  if (!selectedNum) return alert('Selecciona un número en el tablero.');
  const name = document.getElementById('buyer-name').value.trim();
  const phone = document.getElementById('buyer-phone').value.trim();
  if (!name) return alert('Ingresa el nombre del participante.');

  state.tickets[selectedNum] = { name, phone };
  saveState();
  renderAll();
}

function releaseTicket() {
  if (!selectedNum || !state.tickets[selectedNum]) return;
  delete state.tickets[selectedNum];
  state.excluded = state.excluded.filter(n => n !== selectedNum);
  document.getElementById('buyer-name').value = '';
  document.getElementById('buyer-phone').value = '';
  saveState();
  renderAll();
}

function updateDrawUI() {
  const prizeName = PRIZES[state.currentPrizeIndex];
  const badge = document.getElementById('round-status');
  const btn = document.getElementById('draw-btn');

  if (state.currentStep === 1) {
    badge.textContent = `${prizeName} • 1.º (Descartado)`;
    btn.textContent = '🎲 Sacar 1.er número';
  } else if (state.currentStep === 2) {
    badge.textContent = `${prizeName} • 2.º (Descartado)`;
    btn.textContent = '🎲 Sacar 2.º número';
  } else {
    badge.textContent = `${prizeName} • 3.º (¡GANADOR!)`;
    btn.textContent = '🏆 Sacar 3.er número (GANADOR)';
  }
}

function drawNext() {
  const excludedSet = new Set(state.excluded);
  const eligible = Object.keys(state.tickets)
    .map(Number)
    .filter(n => !excludedSet.has(n));

  if (eligible.length === 0) {
    return alert('No quedan boletos activos sin excluir.');
  }

  const picked = eligible[Math.floor(Math.random() * eligible.length)];
  const info = state.tickets[picked];
  const prizeName = PRIZES[state.currentPrizeIndex];
  const isWinner = state.currentStep === 3;

  state.excluded.push(picked);

  const box = document.getElementById('result-box');
  box.style.display = 'block';
  document.getElementById('result-number').textContent = `#${String(picked).padStart(2, '0')}`;
  document.getElementById('result-name').textContent = info.name;

  if (isWinner) {
    state.winners[state.currentPrizeIndex] = { num: picked, name: info.name };
    document.getElementById('result-label').textContent = `🏆 ¡GANADOR DE ${prizeName.toUpperCase()}!`;
    document.getElementById('result-number').style.color = '#f59e0b';
    state.history.push({ num: picked, name: info.name, label: `Ganó ${prizeName}`, isWinner: true });

    state.currentStep = 1;
    const nextPending = PRIZES.findIndex((_, i) => !state.winners[i]);
    if (nextPending !== -1) state.currentPrizeIndex = nextPending;
  } else {
    document.getElementById('result-label').textContent = `❌ Intento ${state.currentStep} — Excluido`;
    document.getElementById('result-number').style.color = '#94a3b8';
    state.history.push({ num: picked, name: info.name, label: `${prizeName} (${state.currentStep}.º fuera)`, isWinner: false });
    state.currentStep++;
  }

  saveState();
  renderAll();
}

function renderHistory() {
  const list = document.getElementById('history-list');
  list.innerHTML = '';
  state.history.slice().reverse().forEach(item => {
    const div = document.createElement('div');
    div.className = `history-item ${item.isWinner ? 'win' : ''}`;
    div.innerHTML = `
      <span><strong>#${String(item.num).padStart(2, '0')}</strong> ${item.name}</span>
      <span style="color:${item.isWinner ? '#f59e0b' : '#94a3b8'};">${item.label}</span>
    `;
    list.appendChild(div);
  });
}

function resetDraw() {
  if (!confirm('¿Reiniciar ganadores, excluidos e historial del sorteo? (Se conservan los boletos vendidos)')) return;
  state.excluded = [];
  state.winners = {};
  state.history = [];
  state.currentStep = 1;
  state.currentPrizeIndex = 0;
  document.getElementById('result-box').style.display = 'none';
  saveState();
  renderAll();
}

renderAll();
