// ===================== UTILS.JS =====================
// Auth guard
function requireAuth() {
  if (localStorage.getItem('ufads_auth') !== 'true') {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

function logout() {
  localStorage.removeItem('ufads_auth');
  localStorage.removeItem('ufads_user');
  window.location.href = 'index.html';
}

// ---- Data helpers ----
function getData(key) {
  try { return JSON.parse(localStorage.getItem('ufads_' + key)) || []; } catch { return []; }
}

function saveData(key, arr) {
  localStorage.setItem('ufads_' + key, JSON.stringify(arr));
}

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// ---- Formatting ----
function fmt(val) {
  const n = parseFloat(val) || 0;
  return 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtDate(str) {
  if (!str) return '—';
  const [y, m, d] = str.split('-');
  return `${d}/${m}/${y}`;
}

function today() {
  return new Date().toISOString().split('T')[0];
}

// ---- Status badge ----
function statusBadge(total, pago) {
  const t = parseFloat(total) || 0;
  const p = parseFloat(pago) || 0;
  if (p <= 0) return '<span class="badge badge-pendente">Não pago</span>';
  if (p >= t) return '<span class="badge badge-pago">Pago integralmente</span>';
  return '<span class="badge badge-parcial">Pago parcialmente</span>';
}

function statusText(total, pago) {
  const t = parseFloat(total) || 0;
  const p = parseFloat(pago) || 0;
  if (p <= 0) return 'não pago';
  if (p >= t) return 'pago integralmente';
  return 'pago parcialmente';
}

function formaBadge(forma) {
  if (!forma) return '';
  if (forma === 'pix') return '<span class="badge badge-pix">PIX</span>';
  if (forma === 'dinheiro') return '<span class="badge badge-dinheiro">Dinheiro</span>';
  if (forma === 'misto') return '<span class="badge badge-misto">Misto</span>';
  return forma;
}

// ---- Sidebar active link ----
function setActiveNav() {
  const path = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === path) link.classList.add('active');
  });
}

// ---- Caixa impact ----
function addToCaixa(descricao, valor, categoria, forma, tipo, ref) {
  const movs = getData('caixa');
  movs.push({
    id: genId(),
    tipo,
    data: today(),
    descricao,
    categoria,
    valor: parseFloat(valor),
    forma,
    justificativa: '',
    ref: ref || '',
    auto: true
  });
  saveData('caixa', movs);
}

// Congregações seed
function initCongregacoes() {
  if (!localStorage.getItem('ufads_congregacoes')) {
    saveData('congregacoes', [
      { id: 'c1', nome: 'Café Sem Troco' },
      { id: 'c2', nome: 'Monte Sião' },
      { id: 'c3', nome: 'Betel' },
      { id: 'c4', nome: 'Ebenézer' }
    ]);
  }
}

initCongregacoes();
