// Application Data
const appData = {
  site: {
    id: 'site-001',
    name: 'Greenfield Village Microgrid',
    location: 'Rajasthan, India',
    capacity: 50,
    status: 'operational'
  },
  households: [
    { id: 'hh-001', name: 'Sharma Family', owner: 'Rajesh Sharma', credits: 145, consumption: 2.3, status: 'ok' },
    { id: 'hh-002', name: 'Patel Residence', owner: 'Priya Patel', credits: 203, consumption: 1.8, status: 'ok' },
    { id: 'hh-003', name: 'Kumar House', owner: 'Amit Kumar', credits: 87, consumption: 3.1, status: 'warning' },
    { id: 'hh-004', name: 'Singh Farm', owner: 'Gurpreet Singh', credits: 312, consumption: 4.2, status: 'ok' },
    { id: 'hh-005', name: 'Reddy Store', owner: 'Lakshmi Reddy', credits: 176, consumption: 2.7, status: 'ok' },
    { id: 'hh-006', name: 'Mehta Clinic', owner: 'Dr. Anil Mehta', credits: 98, consumption: 3.5, status: 'ok' },
    { id: 'hh-007', name: 'Verma Dairy', owner: 'Suresh Verma', credits: 234, consumption: 2.9, status: 'ok' },
    { id: 'hh-008', name: 'Gupta Workshop', owner: 'Rakesh Gupta', credits: 156, consumption: 3.8, status: 'warning' },
    { id: 'hh-009', name: 'Nair School', owner: 'Principal Nair', credits: 421, consumption: 5.2, status: 'ok' },
    { id: 'hh-010', name: 'Joshi Temple', owner: 'Pandit Joshi', credits: 89, consumption: 1.2, status: 'ok' },
    { id: 'hh-011', name: 'Desai Pumps', owner: 'Kiran Desai', credits: 267, consumption: 4.6, status: 'ok' },
    { id: 'hh-012', name: 'Rao Community Hall', owner: 'Village Council', credits: 198, consumption: 2.4, status: 'ok' }
  ],
  alerts: [
    { id: 'alert-001', severity: 'medium', message: 'Battery SOC below 25% - charging recommended', timestamp: '2 hours ago', status: 'active' },
    { id: 'alert-002', severity: 'low', message: 'Panel soiling detected on Array 2 - cleaning scheduled', timestamp: '5 hours ago', status: 'acknowledged' },
    { id: 'alert-003', severity: 'low', message: 'Unusual consumption spike at Kumar House', timestamp: '1 day ago', status: 'resolved' }
  ],
  challenges: [
    { id: 'ch-001', title: 'Reduce Consumption by 15%', description: 'Lower your energy use this week', progress: 68, target: 100, reward: 50, deadline: '3 days remaining' },
    { id: 'ch-002', title: 'Earn 100 Credits', description: 'Generate surplus energy to earn tokens', progress: 84, target: 100, reward: 25, deadline: '5 days remaining' },
    { id: 'ch-003', title: 'Zero Waste Weekend', description: 'Minimize grid losses this weekend', progress: 0, target: 100, reward: 75, deadline: 'Starting in 2 days' }
  ],
  badges: [
    { name: 'Early Adopter', icon: '⭐', earned: true },
    { name: 'Energy Saver', icon: '🌿', earned: true },
    { name: 'Community Helper', icon: '🤝', earned: true },
    { name: 'Solar Champion', icon: '☀️', earned: false },
    { name: 'Grid Master', icon: '⚡', earned: false }
  ],
  workOrders: [
    { id: 'wo-001', site: 'Greenfield Village', issue: 'Panel cleaning required', priority: 'medium', status: 'new', assigned: 'Unassigned', created: 'Nov 13, 2025' },
    { id: 'wo-002', site: 'Greenfield Village', issue: 'Battery temperature monitoring', priority: 'high', status: 'in-progress', assigned: 'Technician Raj', created: 'Nov 12, 2025' },
    { id: 'wo-003', site: 'Greenfield Village', issue: 'Inverter firmware update', priority: 'low', status: 'completed', assigned: 'Technician Maya', created: 'Nov 10, 2025' }
  ],
  devices: [
    { id: 'dev-solar-01', type: 'Solar Array', model: 'Tata 40kW', capacity: 40, status: 'online', health: 92, lastMaintenance: 'Oct 15, 2025', nextService: 'Jan 15, 2026' },
    { id: 'dev-battery-01', type: 'Battery Bank', model: 'Exide 100kWh', capacity: 100, soh: 87, status: 'online', health: 87, lastMaintenance: 'Oct 20, 2025', nextService: 'Jan 20, 2026' },
    { id: 'dev-inverter-01', type: 'Inverter', model: 'Delta 50kW', capacity: 50, status: 'online', health: 95, lastMaintenance: 'Oct 10, 2025', nextService: 'Jan 10, 2026' }
  ],
  currentUser: {
    name: 'Rajesh Sharma',
    household: 'Sharma Family',
    credits: 145,
    rank: 9
  },
  telemetry: {
    solarGeneration: 28.5,
    batterySOC: 68,
    totalLoad: 24.3,
    gridVoltage: 238,
    gridFrequency: 50.1,
    batteryTemp: 32,
    irradiance: 780
  },
  carbon: {
    totalKg: 18547,
    trees: 847,
    monthly: 1542
  },
  transactions: [
    { from: 'Singh Farm', to: 'Kumar House', amount: 25, timestamp: '2 hours ago', message: 'Evening support' },
    { from: 'Nair School', to: 'Sharma Family', amount: 15, timestamp: '5 hours ago', message: 'Thanks!' },
    { from: 'Sharma Family', to: 'Patel Residence', amount: 10, timestamp: '1 day ago', message: 'Neighbor help' },
    { from: 'Desai Pumps', to: 'Mehta Clinic', amount: 20, timestamp: '1 day ago', message: 'Emergency backup' },
    { from: 'Verma Dairy', to: 'Reddy Store', amount: 30, timestamp: '2 days ago', message: 'Trade credit' }
  ]
};

// State Management
let currentView = 'dashboard';
let telemetryCharts = {};
let telemetryData = {
  solar: [],
  battery: [],
  load: [],
  timestamps: []
};

// Initialize Application
// Start the full app (called after login)
function startApp() {
  // populate nav user select early so login can use it
  populateNavUserSelect();
  initializeNavigation();
  initializeDashboard();
  initializeCommunity();
  initializeAnalytics();
  initializeAdmin();
  startTelemetrySimulation();
  updateNavAvatar();
  // make sure dashboard is the active view after startup
  try { switchView('dashboard'); } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  // Login overlay removed — start the app immediately
  startApp();
});



// Navigation
function initializeNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const view = link.getAttribute('data-view');
      switchView(view);
    });
  });
}

function switchView(view) {
  // If admin requested, require frontend auth
  if (view === 'admin' && !requireAdminAuth()) return;

  // Update nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-view') === view) {
      link.classList.add('active');
    }
  });

  // Update views
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const viewEl = document.getElementById(`${view}-view`);
  if (viewEl) viewEl.classList.add('active');
  currentView = view;
}

// Frontend-only admin check (no backend). Uses localStorage to remember session.
function requireAdminAuth() {
  try {
    if (localStorage.getItem('isAdmin') === 'true') return true;
  } catch (e) {}

  const pass = prompt('Enter admin password (frontend-only):');
  // NOTE: This is client-side only. Change password as needed.
  if (pass === 'admin123') {
    try { localStorage.setItem('isAdmin', 'true'); } catch (e) {}
    showToast('Admin access granted (frontend only)', 'success');
    return true;
  }
  showToast('Admin access denied', 'error');
  return false;
}

// Dashboard Initialization
function initializeDashboard() {
  updateKPIs();
  renderVillageGrid();
  initializeCharts();
  renderAlerts();
}

function updateKPIs() {
  document.getElementById('totalGeneration').textContent = appData.telemetry.solarGeneration.toFixed(1);
  document.getElementById('batterySOC').textContent = appData.telemetry.batterySOC;
  document.getElementById('activeLoads').textContent = appData.telemetry.totalLoad.toFixed(1);
  
  const totalCredits = appData.households.reduce((sum, h) => sum + h.credits, 0);
  document.getElementById('communityCredits').textContent = totalCredits;
  
  // Update user credits in nav
  document.getElementById('userCredits').textContent = appData.currentUser.credits;
}

function renderVillageGrid() {
  const grid = document.getElementById('villageGrid');
  grid.innerHTML = appData.households.map(household => `
    <div class="household-tile status-${household.status}" data-household-id="${household.id}">
      <div class="household-icon">🏠</div>
      <div class="household-name">${household.name}</div>
      <div class="household-owner">${household.owner}</div>
      <div class="household-credits">${household.credits} credits</div>
    </div>
  `).join('');

  // Add click handlers
  grid.querySelectorAll('.household-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      const householdId = tile.getAttribute('data-household-id');
      showHouseholdModal(householdId);
    });
  });
}

function showHouseholdModal(householdId) {
  const household = appData.households.find(h => h.id === householdId);
  if (!household) return;

  const modal = document.getElementById('householdModal');
  document.getElementById('modalTitle').textContent = household.name;
  document.getElementById('modalBody').innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 16px;">
      <div class="info-row">
        <span>Owner:</span>
        <span>${household.owner}</span>
      </div>
      <div class="info-row">
        <span>Status:</span>
        <span class="status status--${household.status === 'ok' ? 'success' : 'warning'}">${household.status.toUpperCase()}</span>
      </div>
      <div class="info-row">
        <span>Credits Balance:</span>
        <span style="font-weight: 600; color: var(--color-primary);">${household.credits} credits</span>
      </div>
      <div class="info-row">
        <span>Avg Consumption:</span>
        <span>${household.consumption} kW</span>
      </div>
      <div class="info-row">
        <span>Current Load:</span>
        <span>${(household.consumption * (0.9 + Math.random() * 0.2)).toFixed(1)} kW</span>
      </div>
      <div style="margin-top: 16px;">
        <button class="btn btn--primary btn--full-width" onclick="requestCredits('${household.id}')">Request Credits</button>
      </div>
    </div>
  `;
  modal.classList.add('active');
}

function requestCredits(householdId) {
  showToast('Credit request sent successfully!', 'success');
  closeModal('householdModal');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

// Modal close handlers (safe)
const modalCloseBtn = document.getElementById('modalClose');
if (modalCloseBtn) modalCloseBtn.addEventListener('click', () => closeModal('householdModal'));
const workOrderModalCloseBtn = document.getElementById('workOrderModalClose');
if (workOrderModalCloseBtn) workOrderModalCloseBtn.addEventListener('click', () => closeModal('workOrderModal'));

// Close modal on backdrop click
document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
});

function initializeCharts() {
  // Generate initial data
  const now = Date.now();
  for (let i = 24; i >= 0; i--) {
    const hour = i;
    const time = new Date(now - (i * 60 * 60 * 1000));
    telemetryData.timestamps.push(time.getHours() + ':00');
    
    // Solar follows daylight pattern
    const solarValue = hour >= 6 && hour <= 18 
      ? 30 * Math.sin((hour - 6) / 12 * Math.PI) * (0.8 + Math.random() * 0.4)
      : 0;
    telemetryData.solar.push(solarValue);
    
    // Battery charges during day, discharges at night
    const batteryValue = 45 + 30 * Math.sin((hour - 6) / 24 * Math.PI * 2) + (Math.random() - 0.5) * 10;
    telemetryData.battery.push(Math.max(20, Math.min(90, batteryValue)));
    
    // Load higher in morning/evening
    const loadValue = 15 + 10 * (Math.sin((hour - 8) / 12 * Math.PI) + 0.5) + Math.random() * 5;
    telemetryData.load.push(loadValue);
  }

  // Create charts
  createChart('solarChart', 'Solar Generation (kW)', telemetryData.solar, '#4A7C59');
  createChart('batteryChart', 'Battery SOC (%)', telemetryData.battery, '#FDB022');
  createChart('loadChart', 'Total Load (kW)', telemetryData.load, '#5B9BD5');
}

function createChart(canvasId, label, data, color) {
  const ctx = document.getElementById(canvasId).getContext('2d');
  telemetryCharts[canvasId] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: telemetryData.timestamps,
      datasets: [{
        label: label,
        data: data,
        borderColor: color,
        backgroundColor: color + '40',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          mode: 'index',
          intersect: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          }
        },
        x: {
          grid: {
            display: false
          }
        }
      }
    }
  });
}

function renderAlerts() {
  const alertsList = document.getElementById('alertsList');
  alertsList.innerHTML = appData.alerts.map(alert => {
    const severityIcons = { high: '🔴', medium: '🟡', low: '🟢' };
    return `
      <div class="alert-item">
        <div class="alert-icon">${severityIcons[alert.severity]}</div>
        <div class="alert-content">
          <div class="alert-message">${alert.message}</div>
          <div class="alert-time">${alert.timestamp}</div>
        </div>
        <div class="alert-status ${alert.status}">${alert.status}</div>
      </div>
    `;
  }).join('');
}

// Community Page
function initializeCommunity() {
  updateWalletInfo();
  populateRecipientDropdown();
  renderLeaderboard();
  renderChallenges();
  renderBadges();
  renderTransactions();
  // Transfer form handler
  document.getElementById('transferForm').addEventListener('submit', handleTransfer);

  // Generate QR code for wallet and a small sparkline
  try {
    populateQRHouseholdSelect();
    generateWalletQRCode();
  } catch (e) {
    // If libraries not available yet, try later
    setTimeout(() => { try { generateWalletQRCode(); } catch (err) {} }, 500);
  }
}

// Populate nav user selector and update avatar
function populateNavUserSelect() {
  const sel = document.getElementById('navUserSelect');
  if (!sel) return;
  sel.innerHTML = appData.households.map(h => `<option value="${h.id}">${h.name} — ${h.owner}</option>`).join('');
  // set current user selection
  const current = appData.households.find(h => h.name === appData.currentUser.household);
  if (current) sel.value = current.id;
  sel.addEventListener('change', (e) => {
    const id = e.target.value;
    const hh = appData.households.find(h => h.id === id);
    if (hh) {
      appData.currentUser.name = hh.owner;
      appData.currentUser.household = hh.name;
      appData.currentUser.credits = hh.credits;
      appData.currentUser.rank = Math.max(1, Math.floor(Math.random()*20));
      updateWalletInfo();
      updateKPIs();
      renderLeaderboard();
      renderTransactions();
      updateNavAvatar();
      // keep QR household select in sync and regenerate QR
      const qrSel = document.getElementById('qrHouseholdSelect');
      if (qrSel) { qrSel.value = id; generateWalletQRCode(id); }
    }
  });
}

function updateNavAvatar() {
  const el = document.getElementById('navAvatar');
  if (!el) return;
  const name = appData.currentUser.name || appData.currentUser.household || 'User';
  // compute initials from owner name
  const parts = name.split(' ').filter(Boolean);
  let initials = parts.length >= 2 ? (parts[0][0] + parts[parts.length-1][0]) : (name.slice(0,2));
  initials = initials.toUpperCase();
  el.textContent = initials;
  el.title = `${appData.currentUser.household} — ${appData.currentUser.name}`;
}

// Populate QR household select dropdown (all households)
function populateQRHouseholdSelect() {
  const sel = document.getElementById('qrHouseholdSelect');
  if (!sel) return;
  sel.innerHTML = appData.households.map(h => `<option value="${h.id}">${h.name} — ${h.owner}</option>`).join('');
  // default to current user household if present
  const current = appData.households.find(h => h.name === appData.currentUser.household) || appData.households[0];
  if (current) sel.value = current.id;
  sel.addEventListener('change', () => {
    // regenerate QR and also update nav user selection to keep both controls synced
    generateWalletQRCode(sel.value);
    const navSel = document.getElementById('navUserSelect');
    if (navSel) navSel.value = sel.value;
    // also update current user info to the household selected for QR (but don't change credits unexpectedly)
    const hh = appData.households.find(h => h.id === sel.value);
    if (hh) {
      appData.currentUser.name = hh.owner;
      appData.currentUser.household = hh.name;
      appData.currentUser.credits = hh.credits;
      updateWalletInfo();
      updateKPIs();
      renderLeaderboard();
      renderTransactions();
      updateNavAvatar();
    }
  });
}

function updateWalletInfo() {
  document.getElementById('walletBalance').textContent = appData.currentUser.credits;
  document.getElementById('walletOwner').textContent = appData.currentUser.name;
  document.getElementById('walletHousehold').textContent = appData.currentUser.household;
  document.getElementById('walletRank').textContent = `#${appData.currentUser.rank}`;
}

function populateRecipientDropdown() {
  const select = document.getElementById('recipientSelect');
  const options = appData.households
    .filter(h => h.name !== appData.currentUser.household)
    .map(h => `<option value="${h.id}">${h.name} (${h.owner})</option>`)
    .join('');
  select.innerHTML = '<option value="">Select household...</option>' + options;
}

function handleTransfer(e) {
  e.preventDefault();
  const recipient = document.getElementById('recipientSelect').value;
  const amount = parseInt(document.getElementById('amountInput').value);
  const message = document.getElementById('messageInput').value;

  if (!recipient || !amount) {
    showToast('Please select a recipient and enter an amount', 'error');
    return;
  }

  if (amount > appData.currentUser.credits) {
    showToast('Insufficient credits', 'error');
    return;
  }

  // Update credits
  appData.currentUser.credits -= amount;
  const recipientHousehold = appData.households.find(h => h.id === recipient);
  if (recipientHousehold) {
    recipientHousehold.credits += amount;
  }

  // Add transaction
  appData.transactions.unshift({
    from: appData.currentUser.household,
    to: recipientHousehold.name,
    amount: amount,
    timestamp: 'Just now',
    message: message || 'Transfer'
  });

  // Update UI
  updateWalletInfo();
  updateKPIs();
  renderLeaderboard();
  renderTransactions();

  // Reset form
  e.target.reset();
  showToast(`Successfully sent ${amount} credits to ${recipientHousehold.name}!`, 'success');
}

function renderLeaderboard() {
  const leaderboard = [...appData.households]
    .sort((a, b) => b.credits - a.credits)
    .slice(0, 10);

  const leaderboardList = document.getElementById('leaderboardList');
  leaderboardList.innerHTML = leaderboard.map((household, index) => {
    const isCurrentUser = household.name === appData.currentUser.household;
    const trendIcons = { up: '📈', down: '📉', same: '➡️' };
    const trend = ['up', 'down', 'same'][Math.floor(Math.random() * 3)];
    
    return `
      <div class="leaderboard-item ${isCurrentUser ? 'current-user' : ''}">
        <div class="leaderboard-rank ${index < 3 ? 'top-3' : ''}">${index + 1}</div>
        <div class="leaderboard-info">
          <div class="leaderboard-name">${household.name}</div>
          <div class="leaderboard-credits">${household.credits} credits</div>
        </div>
        <div class="leaderboard-trend">${trendIcons[trend]}</div>
      </div>
    `;
  }).join('');
}

function renderChallenges() {
  const grid = document.getElementById('challengesGrid');
  grid.innerHTML = appData.challenges.map(challenge => `
    <div class="challenge-card">
      <div class="challenge-title">${challenge.title}</div>
      <div class="challenge-description">${challenge.description}</div>
      <div class="challenge-progress">
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${challenge.progress}%"></div>
        </div>
        <div class="progress-text">
          <span>${challenge.progress}% complete</span>
          <span>${challenge.progress}/${challenge.target}</span>
        </div>
      </div>
      <div class="challenge-footer">
        <div class="challenge-reward">+${challenge.reward} credits</div>
        <div class="challenge-deadline">⏰ ${challenge.deadline}</div>
      </div>
    </div>
  `).join('');
}

function renderBadges() {
  const grid = document.getElementById('badgesGrid');
  grid.innerHTML = appData.badges.map(badge => `
    <div class="badge-item ${badge.earned ? 'earned' : ''}">
      <div class="badge-icon">${badge.icon}</div>
      <div class="badge-name">${badge.name}</div>
    </div>
  `).join('');
}

function renderTransactions() {
  const list = document.getElementById('transactionsList');
  list.innerHTML = appData.transactions.map(tx => `
    <div class="transaction-item">
      <div class="transaction-icon">💸</div>
      <div class="transaction-details">
        <div class="transaction-parties">${tx.from} → ${tx.to}</div>
        <div class="transaction-time">${tx.timestamp} • ${tx.message}</div>
      </div>
      <div class="transaction-amount">${tx.amount}</div>
    </div>
  `).join('');
}

// Analytics Page
function initializeAnalytics() {
  renderMLInsights();
  renderEquipmentTable();
  createAnalyticsCharts();
  updateCarbonMetrics();
}

function renderMLInsights() {
  const insights = [
    {
      type: 'battery',
      title: 'Battery Health Optimal',
      content: `State of Health: <strong>87%</strong><br>Remaining Useful Life: <strong>1,247 days</strong><br>Current temperature within safe range.`,
      confidence: 94,
      recommendation: 'Continue regular maintenance schedule'
    },
    {
      type: 'panel',
      title: 'Soiling Detected - Array 2',
      content: `<strong>8 panels</strong> affected by dust accumulation.<br>Estimated efficiency loss: <strong>12%</strong>`,
      confidence: 78,
      recommendation: 'Schedule cleaning within 7 days'
    },
    {
      type: 'anomaly',
      title: 'Consumption Anomaly',
      content: `Unusual spike detected at <strong>Kumar House</strong><br>Anomaly score: <strong>0.73</strong>`,
      confidence: 85,
      recommendation: 'New appliance detected - monitor for 48 hours'
    },
    {
      type: 'forecast',
      title: '3-Day Generation Forecast',
      content: `Nov 14: <strong>187 kWh</strong> (89% confidence)<br>Nov 15: <strong>156 kWh</strong> (82% confidence)<br>Nov 16: <strong>201 kWh</strong> (87% confidence)`,
      confidence: 86,
      recommendation: 'Clear weather expected - optimize charging schedule'
    }
  ];

  const grid = document.getElementById('insightsGrid');
  grid.innerHTML = insights.map(insight => `
    <div class="insight-card type-${insight.type}">
      <div class="insight-header">
        <div class="insight-title">${insight.title}</div>
        <div class="insight-confidence">${insight.confidence}% confident</div>
      </div>
      <div class="insight-content">${insight.content}</div>
      <div class="insight-recommendation">💡 ${insight.recommendation}</div>
    </div>
  `).join('');
}

function renderEquipmentTable() {
  const tbody = document.getElementById('equipmentTableBody');
  tbody.innerHTML = appData.devices.map(device => `
    <tr>
      <td><strong>${device.type}</strong></td>
      <td>${device.model}</td>
      <td><span class="status status--success">${device.status}</span></td>
      <td><strong>${device.health}%</strong></td>
      <td>${device.lastMaintenance}</td>
      <td>${device.nextService}</td>
    </tr>
  `).join('');
}

function createAnalyticsCharts() {
  // SOH Trend Chart
  const sohCtx = document.getElementById('sohTrendChart').getContext('2d');
  new Chart(sohCtx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
      datasets: [{
        label: 'Battery SOH (%)',
        data: [95, 94, 93, 92, 91, 90, 89, 89, 88, 87, 87],
        borderColor: '#FDB022',
        backgroundColor: '#FDB02240',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: false,
          min: 80,
          max: 100
        }
      }
    }
  });

  // Production vs Forecast
  const prodCtx = document.getElementById('productionChart').getContext('2d');
  new Chart(prodCtx, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          label: 'Actual',
          data: [4200, 4500, 5100, 5400, 5200, 4800],
          backgroundColor: '#4A7C59'
        },
        {
          label: 'Forecast',
          data: [4000, 4400, 5000, 5300, 5100, 4700],
          backgroundColor: '#4A7C5960'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top' }
      }
    }
  });

  // Efficiency Trends
  const effCtx = document.getElementById('efficiencyChart').getContext('2d');
  new Chart(effCtx, {
    type: 'line',
    data: {
      labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
      datasets: [{
        label: 'System Efficiency (%)',
        data: [89, 90, 88, 91, 92, 91],
        borderColor: '#33808D',
        backgroundColor: '#33808D40',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: false,
          min: 80,
          max: 100
        }
      }
    }
  });
}

function updateCarbonMetrics() {
  document.getElementById('carbonKg').textContent = appData.carbon.totalKg.toLocaleString();
  document.getElementById('carbonTrees').textContent = appData.carbon.trees.toLocaleString();
  document.getElementById('carbonMonthly').textContent = appData.carbon.monthly.toLocaleString();
}

// Admin Page
function initializeAdmin() {
  renderWorkOrders();
  
  document.getElementById('createWorkOrderBtn').addEventListener('click', () => {
    document.getElementById('workOrderModal').classList.add('active');
  });

  document.getElementById('workOrderForm').addEventListener('submit', handleWorkOrderCreate);

  // Wire export buttons (client-side only exports)
  const energyBtn = document.getElementById('export-energy-csv');
  const carbonBtn = document.getElementById('export-carbon-pdf');
  const uptimeBtn = document.getElementById('export-uptime-csv');
  const maintenanceBtn = document.getElementById('export-maintenance-pdf');

  if (energyBtn) energyBtn.addEventListener('click', () => exportReport('energy-production', 'csv'));
  if (carbonBtn) carbonBtn.addEventListener('click', () => exportReport('carbon-credits', 'pdf'));
  if (uptimeBtn) uptimeBtn.addEventListener('click', () => exportReport('system-uptime', 'csv'));
  if (maintenanceBtn) maintenanceBtn.addEventListener('click', () => exportReport('maintenance-log', 'pdf'));
}

// Generate a QR code for the user's wallet using qrcodejs (client-side)
function generateWalletQRCode(householdId) {
  const container = document.getElementById('walletQR');
  if (!container || typeof QRCode === 'undefined') return;
  container.innerHTML = '';
  container.style.width = '120px';
  container.style.height = '120px';
  // determine household to encode
  let hh = null;
  if (householdId) hh = appData.households.find(h => h.id === householdId);
  if (!hh) hh = appData.households.find(h => h.name === appData.currentUser.household) || appData.households[0];
  // Use a small JSON payload for clarity and compatibility when scanning
  const payloadObj = { id: hh.id, household: hh.name, owner: hh.owner };
  const payload = JSON.stringify(payloadObj);
  // generate QR
  new QRCode(container, {
    text: payload,
    width: 120,
    height: 120,
    colorDark: '#000000',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });
}

// Small sparkline in community wallet using Chart.js
// sparkline removed — no-op kept for backward-compatibility
function createWalletSparkline() { /* sparkline removed */ }

// Client-side export helpers
function downloadCSV(filename, csvContent) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function exportReport(report, format) {
  if (format === 'csv') {
    if (report === 'energy-production') {
      // Use telemetryData timestamps and solar values
      const rows = ['timestamp,production_kW'];
      const labels = telemetryData.timestamps && telemetryData.solar ? telemetryData.timestamps : []; 
      const values = telemetryData.solar || [];
      for (let i = 0; i < Math.min(labels.length, values.length); i++) {
        rows.push(`${labels[i]},${values[i].toFixed(2)}`);
      }
      downloadCSV('energy-production.csv', rows.join('\n'));
      showToast('Energy Production CSV downloaded', 'success');
      return;
    }

    if (report === 'system-uptime') {
      // create a small uptime CSV sample
      const rows = ['month,uptime_percent'];
      const months = ['Jan','Feb','Mar','Apr','May','Jun'];
      months.forEach(m => rows.push(`${m},${(98 + Math.floor(Math.random()*3)).toFixed(1)}`));
      downloadCSV('system-uptime.csv', rows.join('\n'));
      showToast('System Uptime CSV downloaded', 'success');
      return;
    }
  }

  if (format === 'pdf') {
    // Use jsPDF UMD
    try {
      const { jsPDF } = window.jspdf || window.jspdf || {};
      const doc = new jsPDF();
      if (report === 'carbon-credits') {
        doc.setFontSize(14);
        doc.text('Carbon Credits Summary', 14, 20);
        doc.setFontSize(11);
        doc.text(`Total CO2 offset (kg): ${appData.carbon.totalKg}`, 14, 36);
        doc.text(`Tree equivalent: ${appData.carbon.trees}`, 14, 44);
        doc.text(`Monthly offset (kg): ${appData.carbon.monthly}`, 14, 52);
        doc.save('carbon-credits-summary.pdf');
        showToast('Carbon Credits PDF downloaded', 'success');
        return;
      }

      if (report === 'maintenance-log') {
        doc.setFontSize(14);
        doc.text('Maintenance Log', 14, 20);
        doc.setFontSize(10);
        let y = 30;
        appData.workOrders.slice(0, 20).forEach(wo => {
          doc.text(`${wo.created} • ${wo.site} • ${wo.issue} • ${wo.assigned}`, 14, y);
          y += 8;
          if (y > 270) { doc.addPage(); y = 20; }
        });
        doc.save('maintenance-log.pdf');
        showToast('Maintenance Log PDF downloaded', 'success');
        return;
      }
    } catch (e) {
      showToast('PDF export failed: PDF library not available', 'error');
    }
  }
}

function renderWorkOrders() {
  const statuses = ['new', 'in-progress', 'completed'];
  
  statuses.forEach(status => {
    const orders = appData.workOrders.filter(wo => wo.status === status);
    const container = document.getElementById(`${status === 'in-progress' ? 'progress' : status}Cards`);
    const countEl = document.getElementById(`${status === 'in-progress' ? 'progress' : status}Count`);
    
    countEl.textContent = orders.length;
    container.innerHTML = orders.map(wo => `
      <div class="kanban-card">
        <div class="kanban-card-header">
          <div class="kanban-card-title">${wo.site}</div>
          <div class="kanban-card-priority ${wo.priority}">${wo.priority}</div>
        </div>
        <div class="kanban-card-issue">${wo.issue}</div>
        <div class="kanban-card-footer">
          <span>${wo.assigned}</span>
          <span>${wo.created}</span>
        </div>
      </div>
    `).join('');
  });
}

function handleWorkOrderCreate(e) {
  e.preventDefault();
  
  const newOrder = {
    id: `wo-${Date.now()}`,
    site: document.getElementById('woSite').value,
    issue: document.getElementById('woIssue').value,
    priority: document.getElementById('woPriority').value,
    status: 'new',
    assigned: document.getElementById('woAssigned').value || 'Unassigned',
    created: 'Just now'
  };

  appData.workOrders.unshift(newOrder);
  renderWorkOrders();
  closeModal('workOrderModal');
  showToast('Work order created successfully!', 'success');
  e.target.reset();
}

// Telemetry Simulation
function startTelemetrySimulation() {
  setInterval(() => {
    // Update telemetry values with realistic variations
    appData.telemetry.solarGeneration = Math.max(0, appData.telemetry.solarGeneration + (Math.random() - 0.5) * 2);
    appData.telemetry.batterySOC = Math.max(20, Math.min(90, appData.telemetry.batterySOC + (Math.random() - 0.5) * 1));
    appData.telemetry.totalLoad = Math.max(15, appData.telemetry.totalLoad + (Math.random() - 0.5) * 1.5);

    // Update KPIs if on dashboard
    if (currentView === 'dashboard') {
      updateKPIs();
      
      // Update power flow values
      document.getElementById('solarFlowValue').textContent = appData.telemetry.solarGeneration.toFixed(1) + ' kW';
      document.getElementById('batteryFlowValue').textContent = appData.telemetry.batterySOC.toFixed(0) + '%';
      document.getElementById('loadsFlowValue').textContent = appData.telemetry.totalLoad.toFixed(1) + ' kW';
      
      // Update chart data
      const now = new Date();
      const timeLabel = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');
      
      // Shift data
      telemetryData.timestamps.shift();
      telemetryData.solar.shift();
      telemetryData.battery.shift();
      telemetryData.load.shift();
      
      telemetryData.timestamps.push(timeLabel);
      telemetryData.solar.push(appData.telemetry.solarGeneration);
      telemetryData.battery.push(appData.telemetry.batterySOC);
      telemetryData.load.push(appData.telemetry.totalLoad);
      
      // Update charts
      Object.values(telemetryCharts).forEach(chart => chart.update('none'));
    }
  }, 3000); // Update every 3 seconds
}

// Toast Notifications
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icons = {
    success: '✓',
    error: '✕',
    info: 'ℹ'
  };
  
  toast.innerHTML = `
    <div class="toast-content">
      <div class="toast-icon">${icons[type]}</div>
      <div class="toast-message">${message}</div>
    </div>
  `;
  
  document.getElementById('toastContainer').appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}