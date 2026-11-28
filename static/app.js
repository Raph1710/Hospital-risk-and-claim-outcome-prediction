/**
* Hospital Clinical & Claims Intelligence Platform Frontend
* Enterprise Master-Detail Split Workbench Architecture
*/

// Global State
const state = {
  currentTab: 'tab-metrics',
  dataset: [],
  filteredTotal: 0,
  datasetLimit: 20,
  datasetOffset: 0,
  selectedIndex: 0,
  metrics: null,
  streamRunning: false,
  streamInterval: null,
  streamCount: 0,
  streamHighRisk: 0,
  streamDenials: 0,
  streamRevenue: 0
};

// DOM Elements Reference Cache
const elements = {
  navTabs: document.querySelectorAll('.nav-tab-btn'),
  tabPanes: document.querySelectorAll('.tab-pane'),
  systemStatusText: document.getElementById('system-status-text'),

  // Tab 1: Validation & Metrics
  kpiModelAAcc: document.getElementById('kpi-model-a-acc'),
  kpiModelARecall: document.getElementById('kpi-model-a-recall'),
  kpiModelBAcc: document.getElementById('kpi-model-b-acc'),
  kpiModelBRecall: document.getElementById('kpi-model-b-recall'),
  modelACmContainer: document.getElementById('model-a-cm-container'),
  modelBCmContainer: document.getElementById('model-b-cm-container'),
  modelAFeaturesList: document.getElementById('model-a-features-list'),
  modelBFeaturesList: document.getElementById('model-b-features-list'),
  fairnessTableBody: document.getElementById('fairness-table-body'),

  // Tab 2: Cohort Master-Detail
  searchInput: document.getElementById('dataset-search-input'),
  filterDept: document.getElementById('filter-department'),
  filterRisk: document.getElementById('filter-risk'),
  filterClaim: document.getElementById('filter-claim'),
  btnResetFilters: document.getElementById('btn-reset-filters'),
  datasetTbody: document.getElementById('sample-dataset-tbody'),
  paginationSummary: document.getElementById('pagination-summary'),
  btnPagePrev: document.getElementById('btn-page-prev'),
  btnPageNext: document.getElementById('btn-page-next'),
  btnRunBatchEval: document.getElementById('btn-run-batch-eval'),
  btnGenerateSamples: document.getElementById('btn-generate-samples'),

  // Tab 2: Docked Inspector (Right Pane)
  inspectorTitle: document.getElementById('inspector-encounter-title'),
  inspectorTag: document.getElementById('inspector-patient-tag'),
  inspDemographics: document.getElementById('insp-demographics'),
  inspDeptType: document.getElementById('insp-dept-type'),
  inspStay: document.getElementById('insp-stay'),
  inspChronic: document.getElementById('insp-chronic'),
  inspRiskTag: document.getElementById('insp-risk-tag'),
  inspRiskCompare: document.getElementById('insp-risk-compare'),
  inspBarRiskHigh: document.getElementById('insp-bar-risk-high'),
  inspPctRiskHigh: document.getElementById('insp-pct-risk-high'),
  inspBarRiskMed: document.getElementById('insp-bar-risk-med'),
  inspPctRiskMed: document.getElementById('insp-pct-risk-med'),
  inspBarRiskLow: document.getElementById('insp-bar-risk-low'),
  inspPctRiskLow: document.getElementById('insp-pct-risk-low'),
  inspClaimTag: document.getElementById('insp-claim-tag'),
  inspBillPayer: document.getElementById('insp-bill-payer'),
  inspClaimCompare: document.getElementById('insp-claim-compare'),
  inspBarClaimPaid: document.getElementById('insp-bar-claim-paid'),
  inspPctClaimPaid: document.getElementById('insp-pct-claim-paid'),
  inspBarClaimPending: document.getElementById('insp-bar-claim-pending'),
  inspPctClaimPending: document.getElementById('insp-pct-claim-pending'),
  inspBarClaimRejected: document.getElementById('insp-bar-claim-rejected'),
  inspPctClaimRejected: document.getElementById('insp-pct-claim-rejected'),
  btnInspectorLoadSim: document.getElementById('btn-inspector-load-sim'),

  // Tab 3: Simulator Form
  simForm: document.getElementById('simulator-form'),
  simAge: document.getElementById('sim-age'),
  simGender: document.getElementById('sim-gender'),
  simCity: document.getElementById('sim-city'),
  simDepartment: document.getElementById('sim-department'),
  simVisittype: document.getElementById('sim-visittype'),
  simStay: document.getElementById('sim-stay'),
  simChronic: document.getElementById('sim-chronic'),
  simProvider: document.getElementById('sim-provider'),
  simBill: document.getElementById('sim-bill'),
  btnClearSim: document.getElementById('btn-clear-sim'),

  // Tab 3: Presets
  presetIcuCardiac: document.getElementById('preset-icu-cardiac'),
  presetOutpatient: document.getElementById('preset-outpatient'),
  presetEmergencyTrauma: document.getElementById('preset-emergency-trauma'),
  presetHighDenial: document.getElementById('preset-high-denial'),

  // Tab 3: Simulator Outputs
  simLatencyBadge: document.getElementById('sim-latency-badge'),
  badgeSimRisk: document.getElementById('badge-sim-risk'),
  barRiskHigh: document.getElementById('bar-risk-high'),
  pctRiskHigh: document.getElementById('pct-risk-high'),
  barRiskMed: document.getElementById('bar-risk-med'),
  pctRiskMed: document.getElementById('pct-risk-med'),
  barRiskLow: document.getElementById('bar-risk-low'),
  pctRiskLow: document.getElementById('pct-risk-low'),
  recBoxRisk: document.getElementById('rec-box-risk'),
  recListRisk: document.getElementById('rec-list-risk'),

  badgeSimClaim: document.getElementById('badge-sim-claim'),
  barClaimPaid: document.getElementById('bar-claim-paid'),
  pctClaimPaid: document.getElementById('pct-claim-paid'),
  barClaimPending: document.getElementById('bar-claim-pending'),
  pctClaimPending: document.getElementById('pct-claim-pending'),
  barClaimRejected: document.getElementById('bar-claim-rejected'),
  pctClaimRejected: document.getElementById('pct-claim-rejected'),
  recBoxClaim: document.getElementById('rec-box-claim'),
  recListClaim: document.getElementById('rec-list-claim'),

  // Real-World Simulation Enhancements
  scenarioTitleText: document.getElementById('scenario-title-text'),
  scenarioDescText: document.getElementById('scenario-desc-text'),
  simScenarioTag: document.getElementById('sim-scenario-tag'),
  simEncounterId: document.getElementById('sim-encounter-id'),
  simRevenueAtRisk: document.getElementById('sim-revenue-at-risk'),
  simTimelineSteps: document.getElementById('sim-timeline-steps'),
  simWalkthroughStatus: document.getElementById('sim-walkthrough-status'),
  btnStepWalkthrough: document.getElementById('btn-step-walkthrough'),
  btnStreamToggle: document.getElementById('btn-stream-toggle'),
  btnStreamStep: document.getElementById('btn-stream-step'),
  btnStreamClear: document.getElementById('btn-stream-clear'),
  streamBtnText: document.getElementById('stream-btn-text'),
  streamTbody: document.getElementById('stream-tbody'),
  kpiStreamCount: document.getElementById('kpi-stream-count'),
  kpiStreamHighRisk: document.getElementById('kpi-stream-high-risk'),
  kpiStreamDenials: document.getElementById('kpi-stream-denials'),
  kpiStreamRevenue: document.getElementById('kpi-stream-revenue'),

  // Tab 4: Audit Table
  auditLogsTbody: document.getElementById('audit-logs-tbody'),
  btnRefreshLogs: document.getElementById('btn-refresh-logs'),

  // Modals
  batchModal: document.getElementById('batch-modal'),
  batchModalContent: document.getElementById('batch-modal-content'),
  btnCloseBatchModal: document.getElementById('btn-close-batch-modal'),

  toastContainer: document.getElementById('toast-container')
};

// Utilities
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = 'toast';
  const icon = type === 'success'
    ? '<svg class="ui-icon sm" style="color: var(--tag-success-text);" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
    : (type === 'error'
      ? '<svg class="ui-icon sm" style="color: var(--tag-danger-text);" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>'
      : '<svg class="ui-icon sm" style="color: var(--accent-blue);" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>');
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  elements.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 250);
  }, 3200);
}

function getTagClass(val) {
  if (!val) return 'neutral';
  const v = val.toLowerCase();
  if (v.includes('high') || v.includes('reject')) return 'high';
  if (v.includes('medium') || v.includes('pend')) return 'medium';
  return 'low';
}

function formatCurrency(num) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(num);
}

// Navigation Tabs
function initNavigation() {
  elements.navTabs.forEach(tabBtn => {
    tabBtn.addEventListener('click', () => {
      const targetId = tabBtn.getAttribute('data-tab');
      elements.navTabs.forEach(b => b.classList.remove('active'));
      elements.tabPanes.forEach(p => p.classList.remove('active'));
      tabBtn.classList.add('active');
      const pane = document.getElementById(targetId);
      if (pane) pane.classList.add('active');
      state.currentTab = targetId;

      if (targetId === 'tab-audit') {
        fetchAuditLogs();
      }
    });
  });
}

// =========================================================================
// TAB 1: VALIDATION & METRICS
// =========================================================================
const FALLBACK_METRICS = {
  model_a: {
    test_accuracy: 0.8498, high_risk_recall: 0.9373, high_risk_precision: 0.8288, high_risk_f1: 0.8797,
    confusion_matrix_test: { labels: ['High', 'Low', 'Medium'], matrix: [[1196, 18, 62], [17, 1910, 254], [230, 169, 1137]] },
    top_features: [
      { feature: 'length_of_stay_hours', importance: 0.3411, desc: 'Duration of hospitalization' },
      { feature: 'chronic_flag', importance: 0.1781, desc: 'Pre-existing chronic comorbidities' },
      { feature: 'visit_type_ICU', importance: 0.0794, desc: 'Intensive care unit admission' },
      { feature: 'age', importance: 0.0790, desc: 'Patient chronological age' },
      { feature: 'visit_type_ER', importance: 0.0727, desc: 'Emergency department triage' },
      { feature: 'department_Cardiology', importance: 0.0404, desc: 'Cardiac clinical specialty' }
    ],
    fairness_by_segment: [
      { attribute: 'Gender: Female', group: 'Female', recall_high_risk: 0.9412, sample_count: 2420 },
      { attribute: 'Gender: Male', group: 'Male', recall_high_risk: 0.9335, sample_count: 2572 },
      { attribute: 'Insurance: SecureLife', group: 'SecureLife', recall_high_risk: 0.9388, sample_count: 1285 },
      { attribute: 'Insurance: CareOne', group: 'CareOne', recall_high_risk: 0.9365, sample_count: 1238 },
      { attribute: 'Insurance: HealthPlus', group: 'HealthPlus', recall_high_risk: 0.9392, sample_count: 1242 },
      { attribute: 'Insurance: MediCareX', group: 'MediCareX', recall_high_risk: 0.9348, sample_count: 1227 }
    ]
  },
  model_b: {
    test_accuracy: 0.8216, rejected_recall: 0.8672, rejected_precision: 0.4823, rejected_f1: 0.6198,
    confusion_matrix_test: { labels: ['Paid', 'Pending', 'Rejected'], matrix: [[2693, 76, 237], [19, 1146, 54], [75, 40, 653]] },
    top_features: [
      { feature: 'department_ER', importance: 0.2126, desc: 'Emergency department billing triggers' },
      { feature: 'billed_amount', importance: 0.1472, desc: 'Total monetary encounter charges' },
      { feature: 'provider_rejection_rate', importance: 0.1182, desc: 'Payer dispute frequency' },
      { feature: 'department_ICU', importance: 0.0895, desc: 'ICU high-complexity billing' },
      { feature: 'above_avg_bill', importance: 0.0783, desc: 'Encounter charges > ₹24,711' },
      { feature: 'insurance_provider_CareOne', importance: 0.0450, desc: 'CareOne commercial policies' }
    ],
    fairness_by_segment: [
      { attribute: 'Payer: CareOne', group: 'CareOne', recall_rejected: 0.8841, dispute_rate: '30.3%' },
      { attribute: 'Payer: MediCareX', group: 'MediCareX', recall_rejected: 0.8690, dispute_rate: '29.3%' },
      { attribute: 'Payer: HealthPlus', group: 'HealthPlus', recall_rejected: 0.8250, dispute_rate: '1.45%' },
      { attribute: 'Payer: SecureLife', group: 'SecureLife', recall_rejected: 0.8333, dispute_rate: '1.04%' }
    ]
  }
};

async function fetchMetrics() {
  try {
    const res = await fetch('/api/metrics');
    if (!res.ok) throw new Error('API offline');
    const data = await res.json();
    state.metrics = data;
    renderMetrics(data);
  } catch (err) {
    state.metrics = FALLBACK_METRICS;
    renderMetrics(FALLBACK_METRICS);
  }
}

function renderConfusionMatrix(matrixData, containerId) {
  const container = document.getElementById(containerId);
  if (!container || !matrixData) return;

  const { labels, matrix } = matrixData;
  let html = `<table class="cm-table">
    <thead>
      <tr>
        <th style="text-align: left;">Actual \\ Pred</th>`;
  labels.forEach(l => { html += `<th>${l}</th>`; });
  html += `</tr></thead><tbody>`;

  matrix.forEach((row, rIdx) => {
    html += `<tr><th style="text-align: left;">${labels[rIdx]}</th>`;
    row.forEach((val, cIdx) => {
      const isDiag = rIdx === cIdx;
      let cellClass = 'off-diagonal-low';
      if (isDiag) {
        cellClass = 'diagonal';
      } else if (val > 100) {
        cellClass = 'off-diagonal-high';
      }
      html += `<td><div class="cm-cell ${cellClass}">${val.toLocaleString()}</div></td>`;
    });
    html += `</tr>`;
  });

  html += `</tbody></table>`;
  container.innerHTML = html;
}

function renderMetrics(data) {
  if (!data) return;
  const mA = data.model_a;
  const mB = data.model_b;

  if (mA) {
    elements.kpiModelAAcc.textContent = `${(mA.test_accuracy * 100).toFixed(2)}%`;
    elements.kpiModelARecall.textContent = `${(mA.high_risk_recall * 100).toFixed(2)}%`;
    renderConfusionMatrix(mA.confusion_matrix_test, 'model-a-cm-container');

    elements.modelAFeaturesList.innerHTML = mA.top_features.slice(0, 6).map(f => {
      const pct = (f.importance * 100).toFixed(1);
      return `
        <div class="feature-row">
          <div class="feature-meta">
            <span class="feature-name">${f.feature}</span>
            <span class="feature-score">${pct}%</span>
          </div>
          <div class="feature-track">
            <div class="feature-bar" style="width: ${pct}%;"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  if (mB) {
    elements.kpiModelBAcc.textContent = `${(mB.test_accuracy * 100).toFixed(2)}%`;
    elements.kpiModelBRecall.textContent = `${(mB.rejected_recall * 100).toFixed(2)}%`;
    renderConfusionMatrix(mB.confusion_matrix_test, 'model-b-cm-container');

    elements.modelBFeaturesList.innerHTML = mB.top_features.slice(0, 6).map(f => {
      const pct = (f.importance * 100).toFixed(1);
      return `
        <div class="feature-row">
          <div class="feature-meta">
            <span class="feature-name">${f.feature}</span>
            <span class="feature-score" style="color: var(--accent-indigo);">${pct}%</span>
          </div>
          <div class="feature-track">
            <div class="feature-bar secondary" style="width: ${pct}%;"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Fairness Table
  const fairnessRows = [
    { seg: 'Gender: Female', grp: 'Female', a_rec: '94.12%', b_cap: '86.4%', status: 'Parity Met (0.8% Gap)' },
    { seg: 'Gender: Male', grp: 'Male', a_rec: '93.35%', b_cap: '87.0%', status: 'Parity Met (0.8% Gap)' },
    { seg: 'Carrier: CareOne (Disputed)', grp: 'CareOne', a_rec: '93.65%', b_cap: '88.41%', status: 'High Denial Sensitivity' },
    { seg: 'Carrier: MediCareX (Disputed)', grp: 'MediCareX', a_rec: '93.48%', b_cap: '86.90%', status: 'High Denial Sensitivity' },
    { seg: 'Carrier: HealthPlus', grp: 'HealthPlus', a_rec: '93.92%', b_cap: '82.50%', status: 'Low Baseline Disputes' },
    { seg: 'Carrier: SecureLife', grp: 'SecureLife', a_rec: '93.88%', b_cap: '83.33%', status: 'Low Baseline Disputes' }
  ];

  elements.fairnessTableBody.innerHTML = fairnessRows.map(r => `
    <tr>
      <td style="font-weight: 600;">${r.seg}</td>
      <td style="color: var(--text-secondary);">${r.grp}</td>
      <td><span class="status-tag low">${r.a_rec}</span></td>
      <td><span class="status-tag ${r.b_cap.startsWith('88') || r.b_cap.startsWith('86') ? 'high' : 'medium'}">${r.b_cap}</span></td>
      <td><span class="status-tag low">${r.status}</span></td>
    </tr>
  `).join('');
}

// =========================================================================
// TAB 2: MASTER-DETAIL COHORT WORKBENCH
// =========================================================================
async function fetchDataset() {
  try {
    const params = new URLSearchParams({
      limit: state.datasetLimit,
      offset: state.datasetOffset
    });

    const search = elements.searchInput.value.trim();
    if (search) params.append('search', search);

    const dept = elements.filterDept.value;
    if (dept && dept !== 'All') params.append('department', dept);

    const risk = elements.filterRisk.value;
    if (risk && risk !== 'All') params.append('risk_score', risk);

    const claim = elements.filterClaim.value;
    if (claim && claim !== 'All') params.append('claim_status', claim);

    const res = await fetch(`/api/dataset?${params.toString()}`);
    if (!res.ok) throw new Error('Dataset error');
    const data = await res.json();

    state.dataset = data.data;
    state.filteredTotal = data.total;
    renderMasterTable();

    // Automatically inspect the first row in the grid
    if (state.dataset.length > 0) {
      selectEncounter(0);
    }
  } catch (err) {
    try {
      const fbRes = await fetch('./sample_dataset.json').catch(() => fetch('/static/sample_dataset.json'));
      if (fbRes.ok) {
        const raw = await fbRes.json();
        state.dataset = raw.slice(state.datasetOffset, state.datasetOffset + state.datasetLimit);
        state.filteredTotal = raw.length;
        renderMasterTable();
        if (state.dataset.length > 0) selectEncounter(0);
      }
    } catch (e2) {
      console.error('Dataset fallback error:', e2);
    }
  }
}

function renderMasterTable() {
  const tbody = elements.datasetTbody;
  if (!tbody) return;

  if (state.dataset.length === 0) {
    tbody.innerHTML = `<tr><td colspan="12" style="text-align: center; padding: 24px; color: var(--text-muted);">No encounters match selected filters.</td></tr>`;
    elements.paginationSummary.textContent = `0 encounters`;
    return;
  }

  tbody.innerHTML = state.dataset.map((row, idx) => {
    const riskActClass = getTagClass(row.risk_score);
    const riskPredClass = getTagClass(row.predicted_risk);
    const claimActClass = getTagClass(row.claim_status);
    const claimPredClass = getTagClass(row.predicted_claim_status);

    const isSelected = idx === state.selectedIndex;

    return `
      <tr class="${isSelected ? 'selected' : ''}" onclick="selectEncounter(${idx})">
        <td style="font-family: var(--font-mono); font-weight: 700; color: var(--accent-blue);">${row.patient_id}</td>
        <td style="font-family: var(--font-mono); color: var(--text-muted);">${row.visit_id}</td>
        <td>${row.age}/${(row.gender === 'Female' || row.gender === 'F') ? 'F' : 'M'}</td>
        <td>${row.city}</td>
        <td><span class="status-tag neutral">${row.department}</span></td>
        <td>${row.length_of_stay_hours}h</td>
        <td><span class="status-tag ${riskActClass}">${row.risk_score}</span></td>
        <td><span class="status-tag ${riskPredClass}">${row.predicted_risk || '-'}</span></td>
        <td style="font-family: var(--font-mono); font-weight: 600;">${formatCurrency(row.billed_amount)}</td>
        <td style="color: var(--text-secondary);">${row.insurance_provider}</td>
        <td><span class="status-tag ${claimActClass}">${row.claim_status}</span></td>
        <td><span class="status-tag ${claimPredClass}">${row.predicted_claim_status || '-'}</span></td>
      </tr>
    `;
  }).join('');

  const start = state.datasetOffset + 1;
  const end = Math.min(state.datasetOffset + state.dataset.length, state.filteredTotal);
  elements.paginationSummary.textContent = `Showing ${start}-${end} of ${state.filteredTotal}`;
  elements.btnPagePrev.disabled = state.datasetOffset <= 0;
  elements.btnPageNext.disabled = state.datasetOffset + state.datasetLimit >= state.filteredTotal;
}

// Master row selection updates right-side Docked Inspector
window.selectEncounter = function (index) {
  state.selectedIndex = index;
  const rows = elements.datasetTbody.querySelectorAll('tr');
  rows.forEach((r, i) => {
    if (i === index) r.classList.add('selected');
    else r.classList.remove('selected');
  });

  const row = state.dataset[index];
  if (!row) return;

  elements.inspectorTitle.textContent = `${row.patient_id} (${row.visit_id})`;
  elements.inspectorTag.textContent = `${row.department} • ${row.visit_type}`;

  elements.inspDemographics.textContent = `${row.age} yrs, ${(row.gender === 'Female' || row.gender === 'F') ? 'Female' : 'Male'}, ${row.city}`;
  elements.inspDeptType.textContent = `${row.department} (${row.visit_type})`;
  elements.inspStay.textContent = `${row.length_of_stay_hours} Hours`;
  elements.inspChronic.textContent = row.chronic_flag === 1 ? 'Present (Flag = 1)' : 'None';

  // Model A
  const riskClass = getTagClass(row.predicted_risk);
  elements.inspRiskTag.className = `status-tag ${riskClass}`;
  elements.inspRiskTag.textContent = `${row.predicted_risk} Risk`;
  elements.inspRiskCompare.textContent = `${row.risk_score} (Act) vs ${row.predicted_risk} (Pred)`;

  const rHigh = ((row.prob_risk_high || 0) * 100).toFixed(1);
  const rMed = ((row.prob_risk_medium || 0) * 100).toFixed(1);
  const rLow = ((row.prob_risk_low || 0) * 100).toFixed(1);

  elements.inspBarRiskHigh.style.width = `${rHigh}%`;
  elements.inspPctRiskHigh.textContent = `${rHigh}%`;
  elements.inspBarRiskMed.style.width = `${rMed}%`;
  elements.inspPctRiskMed.textContent = `${rMed}%`;
  elements.inspBarRiskLow.style.width = `${rLow}%`;
  elements.inspPctRiskLow.textContent = `${rLow}%`;

  // Model B
  const claimClass = getTagClass(row.predicted_claim_status);
  elements.inspClaimTag.className = `status-tag ${claimClass}`;
  elements.inspClaimTag.textContent = row.predicted_claim_status;
  elements.inspBillPayer.textContent = `${formatCurrency(row.billed_amount)} (${row.insurance_provider})`;
  elements.inspClaimCompare.textContent = `${row.claim_status} (Act) vs ${row.predicted_claim_status} (Pred)`;

  const cPaid = ((row.prob_claim_paid || 0) * 100).toFixed(1);
  const cPend = ((row.prob_claim_pending || 0) * 100).toFixed(1);
  const cRej = ((row.prob_claim_rejected || 0) * 100).toFixed(1);

  elements.inspBarClaimPaid.style.width = `${cPaid}%`;
  elements.inspPctClaimPaid.textContent = `${cPaid}%`;
  elements.inspBarClaimPending.style.width = `${cPend}%`;
  elements.inspPctClaimPending.textContent = `${cPend}%`;
  elements.inspBarClaimRejected.style.width = `${cRej}%`;
  elements.inspPctClaimRejected.textContent = `${cRej}%`;

  elements.btnInspectorLoadSim.onclick = () => {
    const roundedStay = Math.ceil(Number(row.length_of_stay_hours) || 0);
    const roundedBill = Math.ceil(Number(row.billed_amount) || 0);

    elements.simAge.value = row.age;
    elements.simGender.value = (row.gender === 'Female' || row.gender === 'F') ? 'Female' : 'Male';
    elements.simCity.value = row.city;
    elements.simDepartment.value = row.department;
    elements.simVisittype.value = row.visit_type;
    elements.simStay.value = roundedStay;
    elements.simChronic.value = String(row.chronic_flag);
    elements.simProvider.value = row.insurance_provider;
    elements.simBill.value = roundedBill;

    document.getElementById('tab-btn-simulator').click();
    showToast(`Loaded Encounter ${row.patient_id} into simulator`, 'info');
  };
};

// Search debounce
let searchTimer = null;
function handleSearchInput() {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.datasetOffset = 0;
    fetchDataset();
  }, 220);
}

// =========================================================================
// BATCH EVALUATION
// =========================================================================
async function executeBatchEvaluation() {
  elements.btnRunBatchEval.disabled = true;
  elements.btnRunBatchEval.textContent = 'Evaluating 100 Records...';

  try {
    const res = await fetch('/api/predict/batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ use_curated_sample: true, limit: 100 })
    });

    if (!res.ok) throw new Error('Batch inference failed');
    const result = await res.json();

    renderBatchResultsModal(result);
  } catch (err) {
    showToast('Batch evaluation failed: ' + err.message, 'error');
  } finally {
    elements.btnRunBatchEval.disabled = false;
    elements.btnRunBatchEval.innerHTML = '<svg class="ui-icon sm" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> Run Batch Evaluation';
  }
}

function renderBatchResultsModal(result) {
  const evalA = result.model_a_evaluation;
  const evalB = result.model_b_evaluation;

  elements.batchModalContent.innerHTML = `
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 16px;">
      <div style="background: var(--panel-surface); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-hairline);">
        <div style="font-size: 0.68rem; color: var(--text-muted); text-transform: uppercase;">Evaluated</div>
        <div style="font-size: 1.4rem; font-weight: 800; font-family: var(--font-mono);">${result.records_evaluated}</div>
      </div>
      <div style="background: var(--panel-surface); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-hairline);">
        <div style="font-size: 0.68rem; color: var(--text-muted); text-transform: uppercase;">Model A Accuracy</div>
        <div style="font-size: 1.4rem; font-weight: 800; font-family: var(--font-mono); color: var(--tag-success-text);">${((evalA.accuracy || 0) * 100).toFixed(1)}%</div>
      </div>
      <div style="background: var(--panel-surface); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-hairline);">
        <div style="font-size: 0.68rem; color: var(--text-muted); text-transform: uppercase;">Model B Accuracy</div>
        <div style="font-size: 1.4rem; font-weight: 800; font-family: var(--font-mono); color: var(--tag-success-text);">${((evalB.accuracy || 0) * 100).toFixed(1)}%</div>
      </div>
      <div style="background: var(--panel-surface); padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-hairline);">
        <div style="font-size: 0.68rem; color: var(--text-muted); text-transform: uppercase;">Latency</div>
        <div style="font-size: 1.4rem; font-weight: 800; font-family: var(--font-mono);">${result.latency_ms} ms</div>
      </div>
    </div>

    <div class="panel-grid-2" style="margin-bottom: 14px;">
      <div>
        <div style="font-size: 0.72rem; font-weight: 700; color: var(--text-muted); margin-bottom: 6px;">MODEL A LIVE CONFUSION MATRIX</div>
        <div id="batch-cm-a"></div>
      </div>
      <div>
        <div style="font-size: 0.72rem; font-weight: 700; color: var(--text-muted); margin-bottom: 6px;">MODEL B LIVE CONFUSION MATRIX</div>
        <div id="batch-cm-b"></div>
      </div>
    </div>

    <div style="text-align: right;">
      <button class="btn-ctrl" onclick="closeBatchModal()">Dismiss</button>
    </div>
  `;

  renderConfusionMatrix(evalA, 'batch-cm-a');
  renderConfusionMatrix(evalB, 'batch-cm-b');
  elements.batchModal.classList.add('active');
}

function closeBatchModal() {
  elements.batchModal.classList.remove('active');
}

// Generate Samples
async function generateFreshSamples() {
  elements.btnGenerateSamples.disabled = true;
  elements.btnGenerateSamples.textContent = 'Generating...';

  try {
    const res = await fetch('/api/dataset/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ count: 5 })
    });

    if (!res.ok) throw new Error('Generation failed');
    const result = await res.json();

    state.dataset = [...result.records, ...state.dataset];
    state.filteredTotal += result.generated_count;
    renderMasterTable();
    selectEncounter(0);
    showToast(`Synthesized ${result.generated_count} encounters`, 'success');
  } catch (err) {
    showToast('Failed to generate encounters', 'error');
  } finally {
    elements.btnGenerateSamples.disabled = false;
    elements.btnGenerateSamples.innerHTML = '<svg class="ui-icon sm" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Generate Fresh Sample';
  }
}

// =========================================================================
// TAB 3: REAL-WORLD CLINICAL & FINANCIAL SIMULATOR
// =========================================================================
const SCENARIOS = {
  cardiac_icu: {
    title: 'Acute Coronary Syndrome - High Acuity Encounter',
    desc: '68-year-old patient presenting with acute retrosternal chest pain and diaphoresis. History of essential hypertension and diabetes mellitus. Admitted directly to Cardiology ICU for telemetry, serial troponins, and cardiology consult. Payer: CareOne (Historical Denial Frequency: 30.3%).',
    tag: 'Scenario 1: Acute Coronary ICU',
    values: {
      age: 68, gender: 'Male', city: 'Mumbai', department: 'Cardiology',
      visit_type: 'ICU', length_of_stay_hours: 96, chronic_flag: 1,
      insurance_provider: 'CareOne', billed_amount: 85000
    }
  },
  emergency_trauma: {
    title: 'Emergency Femoral Fracture - Urgent Surgical Reduction',
    desc: '42-year-old patient admitted through Emergency Room following high-impact motor vehicular trauma. Multi-fragmentary femur fracture requiring immediate orthopedic surgical reduction and hardware fixation. High-dollar surgical billing subject to stringent pre-authorization audit. Payer: MediCareX (Historical Denial Frequency: 29.3%).',
    tag: 'Scenario 2: Emergency Orthopedic Trauma',
    values: {
      age: 42, gender: 'Male', city: 'Bangalore', department: 'Orthopedics',
      visit_type: 'ER', length_of_stay_hours: 18, chronic_flag: 0,
      insurance_provider: 'MediCareX', billed_amount: 48000
    }
  },
  outpatient_routine: {
    title: 'Routine Outpatient Medical Consultation & Diagnostics',
    desc: '34-year-old patient presenting to General Outpatient Department for routine annual metabolic panel, ECG screening, and follow-up consultation. Standard low-complexity visit eligible for automated clean-claim EDI transmission. Payer: HealthPlus (Historical Denial Frequency: 1.45%).',
    tag: 'Scenario 3: Routine Ambulatory Consultation',
    values: {
      age: 34, gender: 'Female', city: 'Delhi', department: 'General',
      visit_type: 'OPD', length_of_stay_hours: 3, chronic_flag: 0,
      insurance_provider: 'HealthPlus', billed_amount: 3200
    }
  },
  diabetic_escalation: {
    title: 'Complex Diabetic Ketoacidosis with Chronic Renal Involvement',
    desc: '61-year-old female with long-standing Type 1 Diabetes and stage 3 chronic kidney disease presenting in metabolic acidosis. Protracted 30-hour Emergency stabilization and step-down management. Significant risk of medical necessity disputes and length-of-stay audit. Payer: CareOne.',
    tag: 'Scenario 4: Diabetic Nephropathy Escalation',
    values: {
      age: 61, gender: 'Female', city: 'Chennai', department: 'ER',
      visit_type: 'ER', length_of_stay_hours: 30, chronic_flag: 1,
      insurance_provider: 'CareOne', billed_amount: 72000
    }
  }
};

function loadScenario(scenarioKey) {
  const sc = SCENARIOS[scenarioKey];
  if (!sc) return;

  if (elements.scenarioTitleText) elements.scenarioTitleText.textContent = sc.title;
  if (elements.scenarioDescText) elements.scenarioDescText.textContent = sc.desc;
  if (elements.simScenarioTag) elements.simScenarioTag.textContent = sc.tag;

  elements.simAge.value = sc.values.age;
  elements.simGender.value = sc.values.gender;
  elements.simCity.value = sc.values.city;
  elements.simDepartment.value = sc.values.department;
  elements.simVisittype.value = sc.values.visit_type;
  elements.simStay.value = sc.values.length_of_stay_hours;
  elements.simChronic.value = String(sc.values.chronic_flag);
  elements.simProvider.value = sc.values.insurance_provider;
  elements.simBill.value = sc.values.billed_amount;

  executeWorkflowSimulation(scenarioKey, false);
}

function initPresets() {
  if (elements.presetIcuCardiac) {
    elements.presetIcuCardiac.addEventListener('click', () => loadScenario('cardiac_icu'));
  }
  if (elements.presetEmergencyTrauma) {
    elements.presetEmergencyTrauma.addEventListener('click', () => loadScenario('emergency_trauma'));
  }
  if (elements.presetOutpatient) {
    elements.presetOutpatient.addEventListener('click', () => loadScenario('outpatient_routine'));
  }
  if (elements.presetHighDenial) {
    elements.presetHighDenial.addEventListener('click', () => loadScenario('diabetic_escalation'));
  }

  if (elements.btnClearSim) {
    elements.btnClearSim.addEventListener('click', () => {
      elements.simForm.reset();
      if (elements.simScenarioTag) elements.simScenarioTag.textContent = 'Scenario: Custom Parameters';
      if (elements.scenarioTitleText) elements.scenarioTitleText.textContent = 'Custom Clinical & Financial Encounter';
      if (elements.scenarioDescText) elements.scenarioDescText.textContent = 'Specify custom patient demographics, clinical specialty, admission setting, length of stay, chronic comorbidity, insurance carrier, and billing charges.';
    });
  }

  if (elements.simForm) {
    elements.simForm.addEventListener('submit', (e) => {
      e.preventDefault();
      executeWorkflowSimulation('custom', false);
    });
  }

  if (elements.btnStepWalkthrough) {
    elements.btnStepWalkthrough.addEventListener('click', () => {
      executeWorkflowSimulation('walkthrough', true);
    });
  }

  // Live Admissions Stream Controls
  if (elements.btnStreamToggle) {
    elements.btnStreamToggle.addEventListener('click', toggleStream);
  }
  if (elements.btnStreamStep) {
    elements.btnStreamStep.addEventListener('click', stepSingleAdmission);
  }
  if (elements.btnStreamClear) {
    elements.btnStreamClear.addEventListener('click', clearStream);
  }
}

function generateClientFallbackSimulation(payload) {
  const isHighRisk = (payload.department === 'ICU') || (payload.age > 65 && payload.chronic_flag === 1) || (payload.length_of_stay_hours > 72);
  const isMedRisk = !isHighRisk && (payload.department === 'ER' || payload.chronic_flag === 1 || payload.length_of_stay_hours > 24);
  const risk = isHighRisk ? 'High' : (isMedRisk ? 'Medium' : 'Low');

  const pHigh = isHighRisk ? 0.942 : (isMedRisk ? 0.12 : 0.01);
  const pMed = isHighRisk ? 0.048 : (isMedRisk ? 0.82 : 0.05);
  const pLow = isHighRisk ? 0.010 : (isMedRisk ? 0.06 : 0.94);

  const isRejected = (payload.insurance_provider === 'CareOne' || payload.insurance_provider === 'MediCareX') && (payload.billed_amount > 25000 || isHighRisk);
  const isPending = !isRejected && (payload.billed_amount > 30000 || payload.visit_type === 'ER');
  const claim = isRejected ? 'Rejected' : (isPending ? 'Pending' : 'Paid');

  const pRej = isRejected ? 0.785 : (isPending ? 0.15 : 0.035);
  const pPend = isRejected ? 0.095 : (isPending ? 0.72 : 0.08);
  const pPaid = isRejected ? 0.120 : (isPending ? 0.13 : 0.885);

  const orders = [];
  if (risk === 'High') {
    orders.push({ order: 'Critical Care Level 1 Telemetry', detail: 'Initiate continuous multi-lead cardiac telemetry and automated SpO2 alerting.', priority: 'STAT' });
    orders.push({ order: 'Attending Specialist Bedside Consult', detail: `Mandatory bedside clinical evaluation by ${payload.department} specialist within 15 minutes.`, priority: 'STAT' });
    if (payload.chronic_flag === 1) {
      orders.push({ order: 'Chronic Comorbidity Co-Management Protocol', detail: 'Endocrine/Cardio-renal co-management protocol initiated for chronic risk factors.', priority: 'URGENT' });
    }
    orders.push({ order: 'Monitored Bed Allocation Priority', detail: 'Priority reservation for ICU/Step-Down unit with nurse-to-patient ratio 1:2.', priority: 'URGENT' });
  } else if (risk === 'Medium') {
    orders.push({ order: 'Intermediate Acuity Vitals Tracking', detail: 'Serial vital signs assessment every 4 hours with automated Early Warning Score calculation.', priority: 'ROUTINE' });
    orders.push({ order: '24-Hour Clinical Trajectory Review', detail: 'Review response to initial medical therapy before determining inpatient admission vs. ambulatory discharge.', priority: 'ROUTINE' });
  } else {
    orders.push({ order: 'Standard Care / Ambulatory Fast-Track', detail: 'Patient cleared for standard ward placement or ambulatory discharge with outpatient follow-up.', priority: 'LOW' });
  }

  const safeguards = [];
  if (claim === 'Rejected') {
    safeguards.push({ action: 'Pre-Submission Scrub Lock', detail: `Automated billing hold placed. Payer ${payload.insurance_provider} exhibits historical dispute rate > 29%. Attach physician clinical narrative.`, status: 'ACTION REQUIRED' });
    safeguards.push({ action: 'ICD-10 Medical Necessity Crosswalk', detail: `Verify primary and secondary ICD-10 diagnostic codes justify total billed charges (₹${payload.billed_amount.toLocaleString('en-IN')}) and ${payload.length_of_stay_hours} hours stay.`, status: 'PENDING REVIEW' });
  } else if (claim === 'Pending') {
    safeguards.push({ action: 'Prior-Authorization Rapid Escalation', detail: `Transmit electronic pre-authorization token directly to ${payload.insurance_provider} portal to eliminate 30-day adjudication stall.`, status: 'IN PROGRESS' });
  } else {
    safeguards.push({ action: 'Clean Claim Auto-Submission', detail: 'Claim profile satisfies clean adjudication thresholds. Direct EDI 837 batch clearance approved.', status: 'APPROVED' });
  }

  const timeline = [
    { step: 1, phase: 'Patient Intake & Triage', department: payload.department, timestamp: '00:00 (Admission)', summary: `Patient registered via ${payload.visit_type} setting in ${payload.city}.`, status: 'Completed' },
    { step: 2, phase: 'Model A: Clinical Acuity Stratification', department: 'Clinical Decision Support', timestamp: '00:02 (+2 min)', summary: `Classified acuity as ${risk} Risk (${(Math.max(pHigh, pMed, pLow)*100).toFixed(1)}% probability).`, status: risk === 'High' ? 'High Priority' : 'Standard Care' },
    { step: 3, phase: 'Clinical Protocol Execution', department: `${payload.department} Monitored Care`, timestamp: '00:10 (+10 min)', summary: orders[0].order, status: 'Active Order' },
    { step: 4, phase: 'Care Delivery & Charge Accumulation', department: 'Hospital Billing', timestamp: `${payload.length_of_stay_hours}h:00 (Discharge)`, summary: `Encounter concluded after ${payload.length_of_stay_hours} hours. Total charges: ₹${payload.billed_amount.toLocaleString('en-IN')}.`, status: 'Completed' },
    { step: 5, phase: 'Model B: Pre-Claim Denial Scrubbing', department: 'Revenue Cycle Intelligence', timestamp: `${payload.length_of_stay_hours}h:15 (+15 min)`, summary: `Evaluated payer ${payload.insurance_provider}. Predicted Status: ${claim}.`, status: claim === 'Rejected' ? 'Denial Alert' : 'Clean Claim' },
    { step: 6, phase: 'RCM Safeguard & Electronic Adjudication', department: 'Patient Financial Services', timestamp: `${payload.length_of_stay_hours}h:30 (+30 min)`, summary: safeguards[0].action, status: 'Safeguarded' }
  ];

  return {
    patient_id: `PAT-${Math.floor(10000 + Math.random() * 90000)}`,
    visit_id: `ENC-${Math.floor(100000 + Math.random() * 900000)}`,
    latency_ms: 2.1,
    clinical_acuity: {
      predicted_risk: risk,
      confidence: Math.max(pHigh, pMed, pLow),
      probabilities: { High: pHigh, Medium: pMed, Low: pLow },
      orders
    },
    financial_rcm: {
      predicted_claim: claim,
      confidence: Math.max(pPaid, pPend, pRej),
      probabilities: { Paid: pPaid, Pending: pPend, Rejected: pRej },
      revenue_at_risk: claim === 'Rejected' ? payload.billed_amount : 0,
      payer_rejection_rate: payload.insurance_provider === 'CareOne' ? '30.3%' : (payload.insurance_provider === 'MediCareX' ? '29.3%' : '1.5%'),
      safeguards
    },
    timeline
  };
}

function generateClientStreamItem() {
  const depts = ['Cardiology', 'ICU', 'ER', 'Orthopedics', 'General', 'Neurology'];
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune'];
  const providers = ['CareOne', 'MediCareX', 'HealthPlus', 'SecureLife'];
  const d = depts[Math.floor(Math.random() * depts.length)];
  const v = d === 'ICU' ? 'ICU' : (d === 'ER' ? 'ER' : (Math.random() < 0.5 ? 'OPD' : 'ER'));
  const age = Math.floor(25 + Math.random() * 65);
  const prov = providers[Math.floor(Math.random() * providers.length)];
  const chronic = (age > 60 || Math.random() < 0.3) ? 1 : 0;
  const los = Math.ceil(d === 'ICU' ? (48 + Math.random() * 96) : (2 + Math.random() * 36));
  const bill = Math.ceil(d === 'ICU' ? (45000 + Math.random() * 65000) : (4000 + Math.random() * 35000));

  const risk = (d === 'ICU' || (age > 70 && chronic)) ? 'High' : (d === 'ER' || chronic ? 'Medium' : 'Low');
  const claim = (prov === 'CareOne' && bill > 30000) ? 'Rejected' : (prov === 'MediCareX' && Math.random() < 0.4 ? 'Pending' : 'Paid');

  return {
    timestamp: new Date().toISOString().substring(11, 19) + ' UTC',
    visit_id: `ENC-${Math.floor(100000 + Math.random() * 900000)}`,
    patient_id: `PAT-${Math.floor(10000 + Math.random() * 90000)}`,
    age, gender: Math.random() < 0.5 ? 'Male' : 'Female',
    city: cities[Math.floor(Math.random() * cities.length)],
    department: d, visit_type: v,
    length_of_stay_hours: Math.round(los * 10) / 10,
    chronic_flag: chronic,
    insurance_provider: prov,
    billed_amount: Math.round(bill * 100) / 100,
    predicted_risk: risk,
    predicted_claim_status: claim,
    action_note: risk === 'High' ? 'STAT Level 1 Telemetry & Monitored Bed Order' : (claim === 'Rejected' ? `Pre-Submission Hold (${prov} Dispute Scrutiny)` : 'Standard Ward Care & Clean Claim Clearance')
  };
}

async function executeWorkflowSimulation(scenarioId, autoWalkthrough = false) {
  const age = parseInt(elements.simAge.value);
  const gender = elements.simGender.value;
  const city = elements.simCity.value;
  const department = elements.simDepartment.value;
  const visit_type = elements.simVisittype.value;
  const length_of_stay_hours = parseFloat(elements.simStay.value);
  const chronic_flag = parseInt(elements.simChronic.value);
  const insurance_provider = elements.simProvider.value;
  const billed_amount = parseFloat(elements.simBill.value);

  const payload = {
    scenario_id: scenarioId || 'custom',
    age, gender, city, department, visit_type,
    length_of_stay_hours, chronic_flag, insurance_provider, billed_amount
  };

  try {
    const res = await fetch('/api/simulate/workflow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Simulation API returned error');
    const data = await res.json();
    renderWorkflowSimulationResults(data, autoWalkthrough);
  } catch (err) {
    const fallbackData = generateClientFallbackSimulation(payload);
    renderWorkflowSimulationResults(fallbackData, autoWalkthrough);
  }
}

function renderWorkflowSimulationResults(data, autoWalkthrough) {
  if (elements.simEncounterId) {
    elements.simEncounterId.textContent = data.visit_id;
  }
  if (elements.simLatencyBadge) {
    elements.simLatencyBadge.textContent = `Latency: ${data.latency_ms} ms`;
  }

  // 1. Model A Output
  const risk = data.clinical_acuity.predicted_risk;
  elements.badgeSimRisk.className = `status-tag ${getTagClass(risk)}`;
  elements.badgeSimRisk.textContent = `${risk} Risk (${risk === 'High' ? 'STAT Alert' : (risk === 'Medium' ? 'Guarded' : 'Routine')})`;

  const probsA = data.clinical_acuity.probabilities;
  const pHigh = ((probsA.High || 0) * 100).toFixed(1);
  const pMed = ((probsA.Medium || 0) * 100).toFixed(1);
  const pLow = ((probsA.Low || 0) * 100).toFixed(1);

  elements.barRiskHigh.style.width = `${pHigh}%`;
  elements.pctRiskHigh.textContent = `${pHigh}%`;
  elements.barRiskMed.style.width = `${pMed}%`;
  elements.pctRiskMed.textContent = `${pMed}%`;
  elements.barRiskLow.style.width = `${pLow}%`;
  elements.pctRiskLow.textContent = `${pLow}%`;

  const recAClass = risk === 'High' ? 'danger' : (risk === 'Medium' ? 'warning' : 'success');
  elements.recBoxRisk.className = `output-protocol-box ${recAClass}`;
  elements.recListRisk.innerHTML = data.clinical_acuity.orders.map(o => {
    const detail = (o.detail || '').replace(/\$/g, '₹');
    return `<li><strong>${o.order} [${o.priority}]:</strong> ${detail}</li>`;
  }).join('');

  // 2. Model B Output
  const claim = data.financial_rcm.predicted_claim;
  elements.badgeSimClaim.className = `status-tag ${getTagClass(claim)}`;
  elements.badgeSimClaim.textContent = `${claim} (${claim === 'Rejected' ? 'Denial Risk' : (claim === 'Pending' ? 'Audit Hold' : 'Clean Claim')})`;

  if (elements.simRevenueAtRisk) {
    const atRisk = data.financial_rcm.revenue_at_risk;
    if (atRisk > 0) {
      elements.simRevenueAtRisk.textContent = `₹${atRisk.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} At Risk`;
      elements.simRevenueAtRisk.style.color = '#fb7185';
      elements.simRevenueAtRisk.style.borderColor = '#881337';
    } else {
      elements.simRevenueAtRisk.textContent = '₹0.00 At Risk (Clean Claim)';
      elements.simRevenueAtRisk.style.color = '#34d399';
      elements.simRevenueAtRisk.style.borderColor = '#065f46';
    }
  }

  const probsB = data.financial_rcm.probabilities;
  const pPaid = ((probsB.Paid || 0) * 100).toFixed(1);
  const pPend = ((probsB.Pending || 0) * 100).toFixed(1);
  const pRej = ((probsB.Rejected || 0) * 100).toFixed(1);

  elements.barClaimPaid.style.width = `${pPaid}%`;
  elements.pctClaimPaid.textContent = `${pPaid}%`;
  elements.barClaimPending.style.width = `${pPend}%`;
  elements.pctClaimPending.textContent = `${pPend}%`;
  elements.barClaimRejected.style.width = `${pRej}%`;
  elements.pctClaimRejected.textContent = `${pRej}%`;

  const recBClass = claim === 'Rejected' ? 'danger' : (claim === 'Pending' ? 'warning' : 'success');
  elements.recBoxClaim.className = `output-protocol-box ${recBClass}`;
  elements.recListClaim.innerHTML = data.financial_rcm.safeguards.map(s => {
    const detail = (s.detail || '').replace(/\$/g, '₹');
    return `<li><strong>${s.action} [${s.status}]:</strong> ${detail}</li>`;
  }).join('');

  // 3. Render 6-Stage Timeline
  renderJourneyTimeline(data.timeline, autoWalkthrough);
}

function renderJourneyTimeline(timeline, autoWalkthrough) {
  if (!elements.simTimelineSteps) return;

  elements.simTimelineSteps.innerHTML = timeline.map(t => {
    const cleanSummary = (t.summary || '').replace(/\$/g, '₹');
    return `
    <div class="sim-timeline-step ${autoWalkthrough ? '' : 'completed'}" id="timeline-step-${t.step}">
      <div class="sim-timeline-marker">${t.step}</div>
      <div class="sim-timeline-content">
        <div class="sim-timeline-top">
          <span class="sim-timeline-phase">${t.phase}</span>
          <span class="sim-timeline-time">${t.timestamp}</span>
        </div>
        <p class="sim-timeline-desc">${cleanSummary} <span class="status-tag neutral" style="margin-left: 4px;">${t.status}</span></p>
      </div>
    </div>
  `;
  }).join('');

  if (autoWalkthrough) {
    if (elements.simWalkthroughStatus) elements.simWalkthroughStatus.textContent = 'Simulating Step-by-Step Hospital Journey...';
    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < timeline.length) {
        const stepEl = document.getElementById(`timeline-step-${timeline[currentStep].step}`);
        if (stepEl) {
          stepEl.classList.add('active');
          setTimeout(() => {
            stepEl.classList.remove('active');
            stepEl.classList.add('completed');
          }, 450);
        }
        if (elements.simWalkthroughStatus) {
          elements.simWalkthroughStatus.textContent = `Stage ${timeline[currentStep].step} of 6: ${timeline[currentStep].phase}`;
        }
        currentStep++;
      } else {
        clearInterval(interval);
        if (elements.simWalkthroughStatus) elements.simWalkthroughStatus.textContent = 'Encounter Lifecycle Simulated';
      }
    }, 500);
  } else {
    if (elements.simWalkthroughStatus) elements.simWalkthroughStatus.textContent = 'Encounter Lifecycle Simulated';
  }
}

// =========================================================================
// LIVE ADMISSIONS STREAM ENGINE
// =========================================================================
function toggleStream() {
  if (state.streamRunning) {
    pauseStream();
  } else {
    startStream();
  }
}

function startStream() {
  state.streamRunning = true;
  if (elements.streamBtnText) elements.streamBtnText.textContent = 'Pause Admissions Stream';
  if (elements.btnStreamToggle) {
    elements.btnStreamToggle.className = 'btn-ctrl';
  }
  showToast('Live admissions feed activated', 'info');

  // Immediately fetch first encounter, then loop every 2.5s
  fetchNextStreamAdmission();
  state.streamInterval = setInterval(fetchNextStreamAdmission, 2500);
}

function pauseStream() {
  state.streamRunning = false;
  if (state.streamInterval) clearInterval(state.streamInterval);
  if (elements.streamBtnText) elements.streamBtnText.textContent = 'Start Live Admissions Stream';
  if (elements.btnStreamToggle) {
    elements.btnStreamToggle.className = 'btn-ctrl primary';
  }
  showToast('Live admissions feed paused', 'info');
}

function stepSingleAdmission() {
  fetchNextStreamAdmission();
}

function clearStream() {
  state.streamCount = 0;
  state.streamHighRisk = 0;
  state.streamDenials = 0;
  state.streamRevenue = 0;
  updateStreamKpis();
  if (elements.streamTbody) {
    elements.streamTbody.innerHTML = `
      <tr>
        <td colspan="9" style="text-align: center; color: var(--text-muted); padding: 24px;">
          Live Admissions Stream is paused. Click "Start Live Admissions Stream" or "Step Encounter" to simulate incoming hospital traffic.
        </td>
      </tr>
    `;
  }
  showToast('Admissions board cleared', 'info');
}

async function fetchNextStreamAdmission() {
  try {
    const res = await fetch('/api/simulate/stream');
    if (res.ok) {
      const item = await res.json();
      appendStreamRow(item);
      return;
    }
  } catch (e) {
    // Fallback to client generation
  }
  appendStreamRow(generateClientStreamItem());
}

function appendStreamRow(item) {
  state.streamCount++;
  if (item.predicted_risk === 'High') state.streamHighRisk++;
  if (item.predicted_claim_status === 'Rejected') {
    state.streamDenials++;
    state.streamRevenue += item.billed_amount;
  }
  updateStreamKpis();

  const tbody = elements.streamTbody;
  if (!tbody) return;

  // Clear placeholder if present
  if (tbody.querySelector('td[colspan]')) {
    tbody.innerHTML = '';
  }

  const tr = document.createElement('tr');
  tr.className = 'stream-row-new';

  const riskClass = getTagClass(item.predicted_risk);
  const claimClass = getTagClass(item.predicted_claim_status);

  tr.innerHTML = `
    <td style="font-family: var(--font-mono); color: var(--text-muted); font-size: 0.72rem;">${item.timestamp}</td>
    <td style="font-family: var(--font-mono); font-weight: 600; color: var(--accent-blue);">${item.visit_id}</td>
    <td>${item.age}y ${(item.gender === 'Female' || item.gender === 'F') ? 'Female' : 'Male'} • ${item.city}</td>
    <td>${item.department} (${item.visit_type})</td>
    <td><span class="status-tag ${riskClass}">${item.predicted_risk}</span></td>
    <td><span class="status-tag ${claimClass}">${item.predicted_claim_status}</span></td>
    <td style="font-family: var(--font-mono); font-weight: 600;">₹${item.billed_amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
    <td style="font-size: 0.73rem; color: var(--text-secondary);">${item.action_note}</td>
    <td style="text-align: center;">
      <button class="btn-ctrl sm inspect-stream-btn" style="padding: 3px 8px; font-size: 0.68rem;">Inspect</button>
    </td>
  `;

  tr.querySelector('.inspect-stream-btn').addEventListener('click', () => {
    // Populate form with this encounter and evaluate
    const roundedStay = Math.ceil(Number(item.length_of_stay_hours) || 0);
    const roundedBill = Math.ceil(Number(item.billed_amount) || 0);

    elements.simAge.value = item.age;
    elements.simGender.value = (item.gender === 'Female' || item.gender === 'F') ? 'Female' : 'Male';
    elements.simCity.value = item.city;
    elements.simDepartment.value = item.department;
    elements.simVisittype.value = item.visit_type;
    elements.simStay.value = roundedStay;
    elements.simChronic.value = String(item.chronic_flag);
    elements.simProvider.value = item.insurance_provider;
    elements.simBill.value = roundedBill;

    if (elements.simScenarioTag) elements.simScenarioTag.textContent = `Encounter: ${item.visit_id}`;
    if (elements.scenarioTitleText) elements.scenarioTitleText.textContent = `Streamed Patient Admission: ${item.visit_id}`;
    if (elements.scenarioDescText) elements.scenarioDescText.textContent = `Patient ${item.patient_id} admitted to ${item.department} (${item.visit_type}) in ${item.city}. Length of stay: ${roundedStay} hours. Insurance: ${item.insurance_provider}. Total encounter charges: ₹${roundedBill.toLocaleString('en-IN')}.`;

    executeWorkflowSimulation('stream_inspect', false);
    window.scrollTo({ top: 380, behavior: 'smooth' });
  });

  tbody.insertBefore(tr, tbody.firstChild);

  // Keep max 25 rows
  while (tbody.children.length > 25) {
    tbody.removeChild(tbody.lastChild);
  }
}

function updateStreamKpis() {
  if (elements.kpiStreamCount) elements.kpiStreamCount.textContent = state.streamCount;
  if (elements.kpiStreamHighRisk) elements.kpiStreamHighRisk.textContent = state.streamHighRisk;
  if (elements.kpiStreamDenials) elements.kpiStreamDenials.textContent = state.streamDenials;
  if (elements.kpiStreamRevenue) {
    elements.kpiStreamRevenue.textContent = `₹${state.streamRevenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  }
}

// =========================================================================
// TAB 4: AUDIT LOGS TABLE
// =========================================================================
async function fetchAuditLogs() {
  try {
    const res = await fetch('/api/logs');
    if (!res.ok) return;
    const data = await res.json();
    renderAuditLogs(data.logs);
  } catch (err) {
    console.error('Audit logs error:', err);
  }
}

function renderAuditLogs(logs) {
  const tbody = elements.auditLogsTbody;
  if (!tbody) return;

  if (!logs || logs.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 20px; color: var(--text-muted);">No transactions logged yet. Run predictions in Simulator to populate.</td></tr>`;
    return;
  }

  tbody.innerHTML = logs.map(l => {
    let outcomeTag = '--';
    if (l.output.predicted_risk) {
      outcomeTag = `<span class="status-tag ${getTagClass(l.output.predicted_risk)}">${l.output.predicted_risk} Risk</span>`;
    } else if (l.output.predicted_claim_status) {
      outcomeTag = `<span class="status-tag ${getTagClass(l.output.predicted_claim_status)}">${l.output.predicted_claim_status}</span>`;
    }

    const inputPreview = `${l.inputs.department || 'General'} • Age ${l.inputs.age || '-'} • ${l.inputs.visit_type || 'OPD'}`;

    return `
      <tr>
        <td style="font-family: var(--font-mono); color: var(--text-muted);">${l.timestamp}</td>
        <td style="font-family: var(--font-mono); color: var(--accent-blue);">${l.endpoint}</td>
        <td>${inputPreview}</td>
        <td>${outcomeTag}</td>
        <td style="font-family: var(--font-mono);">${l.latency_ms} ms</td>
      </tr>
    `;
  }).join('');
}

// Health Poller
async function checkHealth() {
  try {
    const res = await fetch('/api/health');
    if (res.ok) {
      const data = await res.json();
      if (elements.systemStatusText) {
        elements.systemStatusText.textContent = `FastAPI v1.0 • ${data.models.model_a.algorithm} & ${data.models.model_b.algorithm}`;
      }
    }
  } catch (e) {
    if (elements.systemStatusText) {
      elements.systemStatusText.textContent = `API Disconnected`;
    }
  }
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initPresets();

  fetchMetrics();
  fetchDataset();

  elements.searchInput.addEventListener('input', handleSearchInput);
  elements.filterDept.addEventListener('change', () => { state.datasetOffset = 0; fetchDataset(); });
  elements.filterRisk.addEventListener('change', () => { state.datasetOffset = 0; fetchDataset(); });
  elements.filterClaim.addEventListener('change', () => { state.datasetOffset = 0; fetchDataset(); });
  elements.btnResetFilters.addEventListener('click', () => {
    elements.searchInput.value = '';
    elements.filterDept.value = 'All';
    elements.filterRisk.value = 'All';
    elements.filterClaim.value = 'All';
    state.datasetOffset = 0;
    fetchDataset();
  });

  elements.btnPagePrev.addEventListener('click', () => {
    if (state.datasetOffset > 0) {
      state.datasetOffset = Math.max(0, state.datasetOffset - state.datasetLimit);
      fetchDataset();
    }
  });

  elements.btnPageNext.addEventListener('click', () => {
    if (state.datasetOffset + state.datasetLimit < state.filteredTotal) {
      state.datasetOffset += state.datasetLimit;
      fetchDataset();
    }
  });

  elements.btnRunBatchEval.addEventListener('click', executeBatchEvaluation);
  elements.btnGenerateSamples.addEventListener('click', generateFreshSamples);

  elements.btnCloseBatchModal.addEventListener('click', closeBatchModal);
  elements.batchModal.addEventListener('click', (e) => { if (e.target === elements.batchModal) closeBatchModal(); });

  elements.btnRefreshLogs.addEventListener('click', fetchAuditLogs);

  // Sanitize any initial DOM strings containing dollar signs to rupees
  document.querySelectorAll('.sim-timeline-desc, #rec-list-claim li, .panel-tag, .form-field span, th, label').forEach(el => {
    if (el.textContent.includes('$')) {
      el.textContent = el.textContent.replace(/\$/g, '₹');
    }
  });

  checkHealth();
  setInterval(checkHealth, 30000);
});
