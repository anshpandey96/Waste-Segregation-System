const bins = [
  { id: 'organic',  name: 'Organic Waste',  icon: '🍃', type: 'organic',  fill: 45, zone: 'Block A - Cafeteria' },
  { id: 'plastic',  name: 'Plastic Waste',  icon: '♻️', type: 'plastic',  fill: 85, zone: 'Block B - Entrance' },
  { id: 'paper',    name: 'Paper Waste',    icon: '📄', type: 'paper',    fill: 60, zone: 'Block C - Library' },
  { id: 'metal',    name: 'Metal Waste',    icon: '🔩', type: 'metal',    fill: 95, zone: 'Block D - Workshop' },
  { id: 'ewaste',   name: 'E-Waste',        icon: '💾', type: 'ewaste',   fill: 30, zone: 'Block E - IT Room' },
];

const wasteMapping = {
  plastic_bottle:     { bin: 'Plastic Waste Bin',  icon: '♻️',  color: '#4a9eff', explanation: 'Plastic bottles are recyclable. Rinse before disposal to prevent contamination of other materials.' },
  food_waste:         { bin: 'Organic Waste Bin',  icon: '🍃',  color: '#86c232', explanation: 'Food waste decomposes naturally and can be converted to compost or biogas energy.' },
  newspaper:          { bin: 'Paper Waste Bin',     icon: '📄',  color: '#f5a623', explanation: 'Newspapers are fully recyclable. Keep them dry and free from food contamination.' },
  aluminum_can:       { bin: 'Metal Waste Bin',     icon: '🔩',  color: '#a0a0be', explanation: 'Aluminum cans can be recycled indefinitely. Crush them to save space in the bin.' },
  battery:            { bin: 'E-Waste Bin',         icon: '💾',  color: '#c864ff', explanation: 'Batteries contain toxic chemicals. Never mix with general waste. Handle with care.' },
  cardboard:          { bin: 'Paper Waste Bin',     icon: '📄',  color: '#f5a623', explanation: 'Cardboard is recyclable. Flatten boxes before placing them in the paper bin.' },
  fruit_peel:         { bin: 'Organic Waste Bin',  icon: '🍃',  color: '#86c232', explanation: 'Fruit peels are organic material that can be composted into rich garden fertilizer.' },
  old_phone:          { bin: 'E-Waste Bin',         icon: '💾',  color: '#c864ff', explanation: 'Mobile phones contain rare metals and toxic components. Always use designated e-waste bins.' },
  glass_bottle:       { bin: 'Metal Waste Bin',     icon: '🔩',  color: '#a0a0be', explanation: 'Glass is recyclable. Place in the metal/glass bin. Do not break — it creates hazardous shards.' },
  plastic_bag:        { bin: 'Plastic Waste Bin',  icon: '♻️',  color: '#4a9eff', explanation: 'Plastic bags are recyclable. Collect several and deposit them together in the plastic bin.' },
  coffee_grounds:     { bin: 'Organic Waste Bin',  icon: '🍃',  color: '#86c232', explanation: 'Coffee grounds are rich in nitrogen and excellent for composting.' },
  tin_can:            { bin: 'Metal Waste Bin',     icon: '🔩',  color: '#a0a0be', explanation: 'Tin and steel cans are recyclable metals. Rinse and crush before disposal.' },
  broken_electronics: { bin: 'E-Waste Bin',         icon: '💾',  color: '#c864ff', explanation: 'All broken electronics must go to e-waste to prevent environmental contamination from circuit materials.' },
  office_paper:       { bin: 'Paper Waste Bin',     icon: '📄',  color: '#f5a623', explanation: 'Office paper is among the highest quality paper for recycling. Keep it dry and clean.' },
  vegetable_scraps:   { bin: 'Organic Waste Bin',  icon: '🍃',  color: '#86c232', explanation: 'Vegetable scraps break down quickly and are ideal for community composting programs.' },
};

const binReferenceData = [
  { icon: '🍃', name: 'Organic Bin',  items: 'Food scraps, fruit peels, vegetable waste, coffee grounds' },
  { icon: '♻️', name: 'Plastic Bin',  items: 'Bottles, bags, containers, packaging film' },
  { icon: '📄', name: 'Paper Bin',    items: 'Newspaper, cardboard, office paper, magazines' },
  { icon: '🔩', name: 'Metal Bin',    items: 'Aluminum cans, tin cans, glass bottles, scrap metal' },
  { icon: '💾', name: 'E-Waste Bin',  items: 'Phones, batteries, cables, broken electronics' },
];

const statisticsData = {
  total:    { value: 284, unit: 'kg', max: 400 },
  recycle:  { value: 178, unit: 'kg', max: 400 },
  organic:  { value: 76,  unit: 'kg', max: 400 },
  landfill: { value: 30,  unit: 'kg', max: 400 },
};

const weeklyData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  recycle: [120, 145, 132, 178, 165, 90, 110],
  organic: [60,  72,  68,  76,  80,  42,  55],
  landfill:[28,  35,  30,  30,  22,  18,  25],
};

const impactMetrics = [
  { icon: '♻️', value: '178 kg', label: 'Waste Recycled Today' },
  { icon: '🌿', value: '94 kg',  label: 'CO2 Emissions Saved' },
  { icon: '🧴', value: '53 kg',  label: 'Plastic Recovered' },
  { icon: '👥', value: '342',    label: 'Community Participants' },
  { icon: '🌱', value: '76 kg',  label: 'Compost Generated' },
  { icon: '⚡', value: '12 kWh', label: 'Energy Recovered' },
];

const leaderboardData = [
  { zone: 'Block A — Cafeteria',    sub: 'Organic & General',  score: 98, pct: 98 },
  { zone: 'Block C — Library',      sub: 'Paper & Plastic',    score: 91, pct: 91 },
  { zone: 'Block E — IT Room',      sub: 'E-Waste & General',  score: 87, pct: 87 },
  { zone: 'Block B — Entrance',     sub: 'General & Plastic',  score: 74, pct: 74 },
  { zone: 'Block D — Workshop',     sub: 'Metal & General',    score: 68, pct: 68 },
];

function getStatus(fill) {
  if (fill >= 80) return 'full';
  if (fill >= 50) return 'warning';
  return 'normal';
}

function getStatusLabel(fill) {
  if (fill >= 80) return 'Collection Required';
  if (fill >= 50) return 'Warning';
  return 'Normal';
}

function getUrgencyLabel(fill) {
  if (fill >= 80) return 'Urgent';
  if (fill >= 50) return 'High';
  return 'Normal';
}

function getUrgencyClass(fill) {
  if (fill >= 80) return 'urgent';
  if (fill >= 50) return 'high';
  return 'normal-p';
}

function getUrgencyBadgeClass(fill) {
  if (fill >= 80) return 'urgency-urgent';
  if (fill >= 50) return 'urgency-high';
  return 'urgency-normal';
}

function getPctClass(status) {
  return 'pct-' + status;
}

function renderBins() {
  const grid = document.getElementById('bins-grid');
  grid.innerHTML = '';
  bins.forEach(bin => {
    const status = getStatus(bin.fill);
    const showAlert = status === 'full';
    const card = document.createElement('div');
    card.className = `bin-card status-${status}`;
    card.innerHTML = `
      <div class="bin-card-header">
        <div class="bin-icon-wrap ${bin.type}">${bin.icon}</div>
        <span class="bin-status-badge badge-${status}">${getStatusLabel(bin.fill)}</span>
      </div>
      <div>
        <div class="bin-name">${bin.name}</div>
        <div class="bin-location">${bin.zone}</div>
      </div>
      <div class="bin-fill-section">
        <div class="fill-header">
          <span class="fill-label">Fill Level</span>
          <span class="fill-pct ${getPctClass(status)}">${bin.fill}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${status}" style="width: 0%" data-target="${bin.fill}%"></div>
        </div>
      </div>
      ${showAlert ? `<div class="bin-alert-row">Collection Required — Bin nearly full</div>` : ''}
    `;
    grid.appendChild(card);
  });

  requestAnimationFrame(() => {
    document.querySelectorAll('.progress-fill[data-target]').forEach(bar => {
      setTimeout(() => {
        bar.style.width = bar.dataset.target;
      }, 100);
    });
  });
}

function renderAlertBar() {
  const bar = document.getElementById('alert-bar');
  const fullBins = bins.filter(b => b.fill >= 80);
  if (fullBins.length > 0) {
    const names = fullBins.map(b => b.name).join(', ');
    bar.textContent = `Collection Required: ${names} — Immediate attention needed`;
    bar.classList.remove('hidden');
  } else {
    bar.classList.add('hidden');
  }
}

function renderBinReference() {
  const grid = document.getElementById('bin-reference-grid');
  grid.innerHTML = '';
  binReferenceData.forEach(item => {
    const el = document.createElement('div');
    el.className = 'bin-ref-item';
    el.innerHTML = `
      <div class="bin-ref-icon">${item.icon}</div>
      <div class="bin-ref-name">${item.name}</div>
      <div class="bin-ref-items">${item.items}</div>
    `;
    grid.appendChild(el);
  });
}

function identifyWaste() {
  const select = document.getElementById('waste-select');
  const result = document.getElementById('seg-result');
  const iconEl = document.getElementById('result-icon');
  const nameEl = document.getElementById('result-bin-name');
  const explEl = document.getElementById('result-explanation');

  const key = select.value;
  if (!key || !wasteMapping[key]) {
    result.classList.add('hidden');
    return;
  }

  const data = wasteMapping[key];
  iconEl.textContent = data.icon;
  iconEl.style.background = data.color + '22';
  nameEl.textContent = data.bin;
  explEl.textContent = data.explanation;
  result.classList.remove('hidden');
}

function renderPriority() {
  const sorted = [...bins].sort((a, b) => b.fill - a.fill);
  const list = document.getElementById('priority-list');
  list.innerHTML = '';

  sorted.forEach((bin, i) => {
    const urgency = getUrgencyLabel(bin.fill);
    const item = document.createElement('div');
    item.className = `priority-item ${getUrgencyClass(bin.fill)}`;
    const pctColor = bin.fill >= 80 ? 'var(--red)' : bin.fill >= 50 ? 'var(--amber)' : 'var(--green)';
    item.innerHTML = `
      <span class="priority-rank">${i + 1}</span>
      <span class="priority-icon">${bin.icon}</span>
      <div class="priority-info">
        <div class="priority-bin-name">${bin.name}</div>
        <div class="priority-zone">${bin.zone}</div>
      </div>
      <span class="priority-fill" style="color:${pctColor}">${bin.fill}%</span>
      <span class="priority-urgency ${getUrgencyBadgeClass(bin.fill)}">${urgency}</span>
    `;
    list.appendChild(item);
  });

  const urgent  = bins.filter(b => b.fill >= 80).length;
  const warning = bins.filter(b => b.fill >= 50 && b.fill < 80).length;
  const normal  = bins.filter(b => b.fill < 50).length;

  document.getElementById('ps-urgent').textContent = urgent;
  document.getElementById('ps-warning').textContent = warning;
  document.getElementById('ps-normal').textContent  = normal;

  const minutes = urgent > 0 ? '~15 min' : warning > 0 ? '~45 min' : 'None needed';
  document.getElementById('ps-time').textContent = minutes;
}

function refreshPriority() {
  bins.forEach(b => {
    b.fill = Math.max(10, Math.min(100, b.fill + Math.floor(Math.random() * 10) - 2));
  });
  renderPriority();
  renderBins();
  renderAlertBar();
}

function renderStatistics() {
  const s = statisticsData;
  document.getElementById('stat-total').textContent   = `${s.total.value} kg`;
  document.getElementById('stat-recycle').textContent = `${s.recycle.value} kg`;
  document.getElementById('stat-organic').textContent = `${s.organic.value} kg`;
  document.getElementById('stat-landfill').textContent= `${s.landfill.value} kg`;

  function setBar(id, value, max) {
    setTimeout(() => {
      document.getElementById(id).style.width = ((value / max) * 100) + '%';
    }, 200);
  }

  setBar('stat-total-bar',   s.total.value,   s.total.max);
  setBar('stat-recycle-bar', s.recycle.value, s.total.max);
  setBar('stat-organic-bar', s.organic.value, s.total.max);
  setBar('stat-landfill-bar',s.landfill.value,s.total.max);
}

let trendChartInst = null;
let pieChartInst   = null;

function renderCharts() {
  const chartDefaults = {
    color: 'rgba(138,144,153,0.9)',
    borderColor: 'rgba(255,255,255,0.07)',
  };

  Chart.defaults.color = chartDefaults.color;
  Chart.defaults.borderColor = chartDefaults.borderColor;

  if (trendChartInst) trendChartInst.destroy();
  if (pieChartInst)   pieChartInst.destroy();

  const trendCtx = document.getElementById('trendChart').getContext('2d');
  trendChartInst = new Chart(trendCtx, {
    type: 'line',
    data: {
      labels: weeklyData.labels,
      datasets: [
        {
          label: 'Recyclable',
          data: weeklyData.recycle,
          borderColor: '#1ed760',
          backgroundColor: 'rgba(30,215,96,0.08)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#1ed760',
          pointRadius: 4,
        },
        {
          label: 'Organic',
          data: weeklyData.organic,
          borderColor: '#f5a623',
          backgroundColor: 'rgba(245,166,35,0.06)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#f5a623',
          pointRadius: 4,
        },
        {
          label: 'Landfill',
          data: weeklyData.landfill,
          borderColor: '#ff3b55',
          backgroundColor: 'rgba(255,59,85,0.05)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#ff3b55',
          pointRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 16, font: { family: 'Space Mono', size: 10 } } },
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { font: { family: 'Space Mono', size: 10 } } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { font: { family: 'Space Mono', size: 10 } } },
      },
    },
  });

  const pieCtx = document.getElementById('pieChart').getContext('2d');
  pieChartInst = new Chart(pieCtx, {
    type: 'doughnut',
    data: {
      labels: ['Recyclable', 'Organic', 'Landfill'],
      datasets: [{
        data: [statisticsData.recycle.value, statisticsData.organic.value, statisticsData.landfill.value],
        backgroundColor: ['rgba(30,215,96,0.85)', 'rgba(245,166,35,0.85)', 'rgba(255,59,85,0.85)'],
        borderColor: 'transparent',
        hoverOffset: 6,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      cutout: '65%',
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 14, font: { family: 'Space Mono', size: 10 } } },
      },
    },
  });
}

function renderImpact() {
  const grid = document.getElementById('impact-metrics');
  grid.innerHTML = '';
  impactMetrics.forEach(m => {
    const card = document.createElement('div');
    card.className = 'impact-metric-card';
    card.innerHTML = `
      <div class="imc-icon">${m.icon}</div>
      <div class="imc-value">${m.value}</div>
      <div class="imc-label">${m.label}</div>
    `;
    grid.appendChild(card);
  });

  const list = document.getElementById('leaderboard-list');
  list.innerHTML = '';
  leaderboardData.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'lb-item';
    el.innerHTML = `
      <span class="lb-rank ${i < 3 ? 'top' : ''}">${i + 1}</span>
      <div class="lb-info">
        <div class="lb-zone">${item.zone}</div>
        <div class="lb-sub">${item.sub}</div>
      </div>
      <div class="lb-bar-wrap">
        <div class="lb-bar" style="width: ${item.pct}%"></div>
      </div>
      <span class="lb-score">${item.score}</span>
    `;
    list.appendChild(el);
  });
}

const sectionMeta = {
  dashboard:   { title: 'Bin Monitoring',       sub: 'Live status across all collection points' },
  segregation: { title: 'Segregation Guide',    sub: 'Identify the correct bin for any waste item' },
  priority:    { title: 'Collection Priority',  sub: 'Ranked queue for waste collection dispatch' },
  statistics:  { title: 'Waste Statistics',     sub: 'Daily and weekly collection data' },
  impact:      { title: 'Community Impact',     sub: 'Environmental outcomes from waste management' },
};

function showSection(id, el) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('section-' + id).classList.add('active');
  if (el) el.classList.add('active');

  const meta = sectionMeta[id];
  document.getElementById('section-title').textContent = meta.title;
  document.getElementById('section-sub').textContent   = meta.sub;

  if (id === 'statistics') renderCharts();

  const sidebar = document.getElementById('sidebar');
  if (sidebar.classList.contains('open')) sidebar.classList.remove('open');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('clock').textContent = `${h}:${m}:${s}`;
}

function simulateLiveData() {
  bins.forEach(b => {
    const delta = (Math.random() - 0.35) * 0.4;
    b.fill = Math.max(0, Math.min(100, b.fill + delta));
  });
  renderBins();
  renderAlertBar();
}

function init() {
  renderBins();
  renderAlertBar();
  renderBinReference();
  renderPriority();
  renderStatistics();
  renderImpact();
  updateClock();
  setInterval(updateClock, 1000);
  setInterval(simulateLiveData, 8000);
}

document.addEventListener('DOMContentLoaded', init);