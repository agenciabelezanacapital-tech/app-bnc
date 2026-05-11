// ================================================
// BELEZA NA CAPITAL — app.js
// ================================================

// ── LOGIN ──────────────────────────────────────
const BNC_USERS = [
  { user: 'willyam', pass: 'bnc2026', name: 'Willyam', role: 'Admin' },
  { user: 'ingrid',  pass: 'bnc2026', name: 'Ingrid',  role: 'Equipe' },
  { user: 'clara',   pass: 'bnc2026', name: 'Clara',   role: 'Equipe' },
  { user: 'joao',    pass: 'bnc2026', name: 'João',    role: 'Equipe' },
  { user: 'gabriel', pass: 'bnc2026', name: 'Gabriel', role: 'Equipe' },
  { user: 'rafa',    pass: 'bnc2026', name: 'Rafa',    role: 'Equipe' },
  { user: 'lucas',   pass: 'bnc2026', name: 'Lucas',   role: 'Equipe' },
  { user: 'laura',   pass: 'bnc2026', name: 'Laura',   role: 'Equipe' },
  { user: 'jose',    pass: 'bnc2026', name: 'José',    role: 'Equipe' },
];

let currentUser = null;

function doLogin() {
  const u = document.getElementById('login-user').value.trim().toLowerCase();
  const p = document.getElementById('login-pass').value;
  const found = BNC_USERS.find(x => x.user === u && x.pass === p);
  if (!found) {
    document.getElementById('login-error').style.display = 'block';
    document.getElementById('login-pass').value = '';
    return;
  }
  currentUser = found;
  document.getElementById('login-error').style.display = 'none';
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('nav-user-name').textContent = found.name;
  renderDashboard();
}

function doLogout() {
  currentUser = null;
  document.getElementById('login-user').value = '';
  document.getElementById('login-pass').value = '';
  document.getElementById('login-screen').style.display = 'flex';
  showView('dashboard');
}

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.getElementById('login-screen').style.display !== 'none') {
    doLogin();
  }
});

// ── DATA ───────────────────────────────────────
const BNC    = ['ANNA VAZ','BAAL BEAUTY','CHAPLIN BARBEARIA','DESIDERATA','FRANCK','JOSIEL SOUZA HAIR','JÔ CRISPIM','LUMIERE','MARKOS DOS ANJOS','MAYK','OH HAIR & BEAUTY','POLLY COLLOR','PRECIOSA','QUE BELEZA','STAR BEM','CAIUBY HAIR','SEND BEAUTY','BELEZA NA CAPITAL','STUDIO 3 IRMAOS'];
const LIGHT  = ['FELIPE HAIR','JOSIAS','KAL','LUXURY TUX BOCA RATON','LUXURY TUX ORLANDO','ORO BEAUTY SPA','PETER COPPOLA','RICARDO MAIA','RUBIA CORREA','DA MATA MOTEL'];
const SOCIAL = ['BEAUTY LAB','CARLA','STAR BEM','LUXURY TUX BOCA RATON','LUXURY TUX ORLANDO','ORO BEAUTY SPA','PETER COPPOLA','RUBIA CORREA','DA MATA MOTEL','JÔ CRISPIM','JOSIEL SOUZA HAIR','ANNA VAZ CONCEPT'];

const CREATIVES  = ['Antes e Depois — Loiro Natural','Depoimento Real — Cliente','Transformação Progressiva','Promoção Corte + Barba','Reels — Dia no Salão','Vídeo Técnica Coloração','Carrossel de Resultados','Depoimento em Vídeo'];
const DEMANDS    = ['Cliente precisa enviar material','Reunião solicitada','Aprovação pendente de criativo','Ajuste no criativo','Cliente precisa gravar vídeo','Entrega de relatório','Revisão de copy'];
const RESP       = ['CS — Ana','CS — João','Tráfego — Pedro','Editor — Clara','Gestor — Rafael'];
const DEM_STATUS = ['aberto','andamento','aguardando','concluido'];
const VID_TYPES  = ['Tráfego','Criativo Ads','Vídeo Cliente','Before & After','Depoimento','Feed'];
const VID_STATUS = ['pendente','edicao','aguardando_aprovacao','aprovado','postado'];
const EDITORS    = ['João','Clara','Rafael','Ana'];
const PRIOS      = ['urgente','alta','normal'];
const MONTHS     = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho'];
const OBS_LIST   = ['','Crescimento acelerado','Sazonalidade alta','Novo criativo ativo','Campanha nova','Queda sazonal','Início'];

// ── UTILS ──────────────────────────────────────
function rnd(a, b)  { return Math.floor(Math.random() * (b - a + 1)) + a; }
function rndF(a, b) { return +(Math.random() * (b - a) + a).toFixed(1); }
function pick(arr)  { return arr[Math.floor(Math.random() * arr.length)]; }

function optCls(d) { return d === 0 ? 'opt-today' : d <= 3 ? 'opt-recent' : 'opt-old'; }
function optLbl(d) { return d === 0 ? 'Hoje' : d === 1 ? 'Ontem' : 'Há ' + d + ' dias'; }
function optSt(d)  { return d === 0 ? 'Hoje' : d <= 3 ? 'Recente' : 'Atenção'; }

function healthClass(v)  { return v >= 70 ? 'sb-ok' : v >= 45 ? 'sb-warn' : 'sb-bad'; }
function healthLabel(v)  { return v >= 70 ? 'Saudável' : v >= 45 ? 'Atenção' : 'Crítico'; }
function wppStatus(d)    { return d <= 3 ? { c: 'sb-ok', t: 'Ativo' } : d <= 7 ? { c: 'sb-warn', t: 'Atenção' } : { c: 'sb-bad', t: 'Inativo' }; }
function sheetStatus(ok, d) { return ok && d <= 2 ? { c: 'ps-ok', t: 'Atualizada', i: '✓' } : ok && d <= 5 ? { c: 'ps-warn', t: 'Atrasada', i: '⚠' } : { c: 'ps-bad', t: 'Não Preenchida', i: '✗' }; }
function demClass(s) { return { aberto: 'dib-open', andamento: 'dib-progress', aguardando: 'dib-wait', concluido: 'dib-done' }[s]; }
function demLabel(s) { return { aberto: 'Aberto', andamento: 'Em Andamento', aguardando: 'Aguard. Cliente', concluido: 'Concluído' }[s]; }

// ── DATA GENERATORS ────────────────────────────
function genVids(clients, cat) {
  const v = [];
  clients.forEach(n => {
    for (let i = 0; i < rnd(1, 5); i++) {
      v.push({ client: n, cat, type: pick(VID_TYPES), status: pick(VID_STATUS), prio: pick(PRIOS), editor: pick(EDITORS), date: `${rnd(1,28)}/0${rnd(3,5)}/25`, days: rnd(0, 18) });
    }
  });
  return v;
}

function genHist(name) {
  const h = [];
  let prev = null, base = rnd(18, 38);
  const meta = rnd(28, 52);
  MONTHS.forEach((m, i) => {
    const n = Math.max(5, i === 0 ? base : base + rnd(-10, 18));
    base = n;
    const d = prev === null ? null : n - prev;
    const obs = i === 0 ? 'Início' : d > 5 ? 'Crescimento acelerado' : d < -3 ? 'Queda sazonal' : pick(OBS_LIST);
    h.push({ mes: m, num: n, diff: d, meta, obs });
    prev = n;
  });
  return h;
}

function genClient(name, cat) {
  const cpl = 0, leads = 0, seg = 0, seg_w = 0;
  const avTotal = 0, avWeek = 0, avMonth = 0, nota = 0, avMeta = 0, avLast = 0;
  const metaBal = 0, gAdsBal = 0, gAdsBid = 0, gAdsLeads = 0, gAdsInv = 0;
  const gAdsCPC = 0, gAdsScore = 0, gAdsStatus = 'pendente';
  const conv = 0, ret = 0, plOk = false, plDays = 0;
  const wppOut = 0, wppIn = 0;
  const nd = rnd(0, 5);
  const dems = Array.from({ length: nd }, () => ({
    title: pick(DEMANDS), resp: pick(RESP),
    date: `${rnd(1,28)}/0${rnd(3,5)}/25`, status: pick(DEM_STATUS)
  }));
  const pen = [];
  if (!plOk) pen.push('Cliente não preencheu planilha');
  if (wppIn > 7) pen.push('Cliente sem resposta no grupo');
  if (dems.some(d => d.status === 'aguardando')) pen.push('Material não enviado pelo cliente');
  const lm = 0, lc = 0, ln = 0, lma = 0;
  const nc = 0, na = 0, m3 = 0;
  const health = 0, score = 0;
  const alerts = [];
  if (cpl > 38)     alerts.push({ t: 'CPL alto',          c: 'red' });
  if (metaBal < 500) alerts.push({ t: 'Saldo Meta baixo',  c: 'red' });
  if (gAdsBal < 400) alerts.push({ t: 'Saldo Google baixo',c: 'red' });
  if (leads < 15)    alerts.push({ t: 'Poucos leads',       c: 'yellow' });
  if (!plOk)         alerts.push({ t: 'Planilha pendente',  c: 'yellow' });
  if (avWeek < 4)    alerts.push({ t: 'Avaliações fracas',  c: 'blue' });
  return { name, cat, cpl, leads, seg, seg_w, avTotal, avWeek, avMonth, nota, avMeta, avLast, metaBal, gAdsBal, gAdsBid, gAdsLeads, gAdsInv, gAdsCPC, gAdsScore, gAdsStatus, conv, ret, plOk, plDays, wppOut, wppIn, dems, pen, lm, lc, ln, lma, nc, na, m3, health, score, alerts, post: false, cri: '—', criCPL: 0, criLeads: 0, criCTR: 0, profVisits: 0 };
}

const SOCIAL_ONLY = SOCIAL.filter(n => !BNC.includes(n) && !LIGHT.includes(n));
const ALL_CLIENTS = [...BNC.map(n => genClient(n, 'BNC')), ...LIGHT.map(n => genClient(n, 'LIGHT')), ...SOCIAL_ONLY.map(n => genClient(n, 'SOCIAL'))];
let ALL_VIDS = [...genVids(BNC, 'BNC'), ...genVids(LIGHT, 'LIGHT'), ...genVids(SOCIAL_ONLY, 'SOCIAL')];
const HIST_DATA = {};
ALL_CLIENTS.forEach(c => { HIST_DATA[c.name] = genHist(c.name); });

let activeFilter = 'all', activeSearch = '', edFilterActive = 'all', currentClientIdx = -1;
const CHECKS = {}, WPP_EDIT = {};

// ── NAV ────────────────────────────────────────
function buildNav() {
  const bncClients = ALL_CLIENTS.filter(c => c.cat === 'BNC');
  document.getElementById('nav-metodo').innerHTML = bncClients.map(c => {
    const idx = ALL_CLIENTS.indexOf(c);
    const dot = c.score >= 70 ? 'var(--green)' : c.score >= 45 ? 'var(--yellow)' : 'var(--red)';
    const label = c.name.length > 22 ? c.name.slice(0, 22) + '…' : c.name;
    return `<div class="nav-item" onclick="openClient(${idx})"><div class="nav-dot" style="background:${dot}"></div>${label}</div>`;
  }).join('');
  document.getElementById('count-bnc').textContent = bncClients.length;

  const lightClients = ALL_CLIENTS.filter(c => c.cat === 'LIGHT');
  document.getElementById('nav-light').innerHTML = lightClients.map(c => {
    const idx = ALL_CLIENTS.indexOf(c);
    const dot = c.score >= 70 ? 'var(--green)' : c.score >= 45 ? 'var(--yellow)' : 'var(--red)';
    const label = c.name.length > 22 ? c.name.slice(0, 22) + '…' : c.name;
    return `<div class="nav-item-light" onclick="openClient(${idx})"><div class="nav-dot" style="background:${dot}"></div>${label}</div>`;
  }).join('');
  document.getElementById('count-light').textContent = lightClients.length;

  const socialClients = ALL_CLIENTS.filter(c => SOCIAL.includes(c.name));
  document.getElementById('nav-social').innerHTML = socialClients.map(c => {
    const idx = ALL_CLIENTS.indexOf(c);
    const label = c.name.length > 22 ? c.name.slice(0, 22) + '…' : c.name;
    return `<div class="nav-item-social" onclick="openClient(${idx})"><div class="nav-dot" style="background:#a855f7"></div>${label}</div>`;
  }).join('');
  document.getElementById('count-social').textContent = socialClients.length;
}

function toggleAcc(key) {
  const body  = document.getElementById('body-' + key);
  const arrow = document.getElementById('arrow-' + key);
  if (!body) return;
  const isOpen = !body.classList.contains('closed');
  body.classList.toggle('closed', isOpen);
  if (arrow) arrow.classList.toggle('open', !isOpen);
}

// ── VIEWS ──────────────────────────────────────
const VIEW_TITLES = { dashboard: 'Dashboard', client: '', central: 'Central Operacional', relatorios: 'Relatórios' };

function showView(v) {
  ['dashboard', 'client', 'central', 'relatorios'].forEach(id => {
    document.getElementById('view-' + id).style.display = 'none';
  });
  document.getElementById('view-' + v).style.display = 'block';
  document.querySelectorAll('.nav-item[data-view]').forEach(el => el.classList.remove('active'));
  const activeLink = document.querySelector(`.nav-item[data-view="${v}"]`);
  if (activeLink) activeLink.classList.add('active');
  const titleEl = document.getElementById('topbar-title');
  if (titleEl && VIEW_TITLES[v]) titleEl.textContent = VIEW_TITLES[v];
  if (v === 'dashboard') renderDashboard();
  if (v === 'central') buildCentralHomeCards();
  if (v === 'relatorios') buildRelatorios();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openClient(idx) {
  currentClientIdx = idx;
  const c = ALL_CLIENTS[idx];
  document.getElementById('client-name').textContent = c.name;
  const badge = document.getElementById('client-badge');
  badge.textContent = c.cat === 'BNC' ? 'Clientes BNC' : c.cat === 'LIGHT' ? 'BNC Light' : 'Social Media';
  badge.className = 'client-badge ' + (c.cat === 'BNC' ? 'cb-bnc' : c.cat === 'LIGHT' ? 'cb-light' : 'cb-social');
  renderClientModules(c, idx);
  showView('client');
}

// ── DASHBOARD ──────────────────────────────────
function getVisible() {
  return ALL_CLIENTS.filter(c => {
    if (activeFilter === 'SOCIAL') {
      if (!SOCIAL.includes(c.name)) return false;
    } else if (activeFilter !== 'all' && c.cat !== activeFilter) return false;
    if (activeSearch && !c.name.toLowerCase().includes(activeSearch.toLowerCase())) return false;
    return true;
  });
}

function renderDashboard() {
  const vis = getVisible();
  const avgCPL    = Math.round(vis.reduce((a, c) => a + c.cpl, 0) / vis.length);
  const totalLeads  = vis.reduce((a, c) => a + c.leads, 0);
  const totalAv     = vis.reduce((a, c) => a + c.avWeek, 0);
  const totalAlerts = vis.reduce((a, c) => a + c.alerts.length, 0);
  const avgScore    = Math.round(vis.reduce((a, c) => a + c.score, 0) / vis.length);

  document.getElementById('dash-metrics').innerHTML = `
    <div class="mc"><div class="mc-accent" style="background:var(--border3)"></div><div class="mc-label">Clientes</div><div class="mc-value">${vis.length}</div><div class="mc-sub">ativos</div></div>
    <div class="mc"><div class="mc-accent" style="background:var(--border2)"></div><div class="mc-label">Leads / semana</div><div class="mc-value silver">${totalLeads}</div><div class="mc-sub">total carteira</div></div>
    <div class="mc"><div class="mc-accent" style="background:var(--border2)"></div><div class="mc-label">CPL médio</div><div class="mc-value">R$${avgCPL}</div><div class="mc-sub">conversa iniciada</div></div>
    <div class="mc"><div class="mc-accent" style="background:var(--border2)"></div><div class="mc-label">Avaliações / sem</div><div class="mc-value silver">${totalAv}</div><div class="mc-sub">Google total</div></div>
    <div class="mc"><div class="mc-accent" style="background:var(--red)"></div><div class="mc-label">Alertas</div><div class="mc-value red">${totalAlerts}</div><div class="mc-sub">requer atenção</div></div>
    <div class="mc"><div class="mc-accent" style="background:var(--border2)"></div><div class="mc-label">Score médio</div><div class="mc-value silver">${avgScore}</div><div class="mc-sub">saúde da carteira</div></div>`;

  const at = {};
  vis.forEach(c => c.alerts.forEach(a => {
    if (!at[a.t]) at[a.t] = { c: a.c, n: 0 };
    at[a.t].n++;
  }));
  document.getElementById('dash-alerts').innerHTML = Object.entries(at).map(([t, v]) =>
    `<div class="alert-chip ac-${v.c === 'red' ? 'red' : v.c === 'yellow' ? 'yellow' : 'blue'}"><div class="chip-dot"></div>${v.n}x ${t}</div>`
  ).join('');

  const cats = activeFilter === 'all' ? ['BNC', 'LIGHT'] : [activeFilter === 'SOCIAL' ? 'LIGHT' : activeFilter];
  document.getElementById('dash-tables').innerHTML = cats.map(cat => {
    const cl = vis.filter(c => c.cat === cat);
    if (!cl.length) return '';
    const avg = Math.round(cl.reduce((a, c) => a + c.score, 0) / cl.length);
    const sc = avg >= 70 ? 'var(--green)' : avg >= 45 ? 'var(--yellow)' : 'var(--red)';
    return `<div style="margin-bottom:20px">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;padding:9px 14px;border-radius:6px;border:1px solid var(--border);background:var(--bg3)">
        <span style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${cat==='BNC'?'var(--silver)':'var(--silver3)'}">${cat === 'BNC' ? 'Clientes BNC' : 'BNC Light'}</span>
        <span style="font-size:10px;font-weight:400;color:var(--text3)">${cat === 'BNC' ? 'Carteira principal' : 'Gestão de tráfego'}</span>
        <span style="margin-left:auto;font-size:9px;font-weight:600;padding:2px 8px;border-radius:3px;background:var(--bg4);color:var(--text3)">${cl.length} clientes</span>
        <span style="font-size:9px;font-weight:700;padding:2px 8px;border-radius:3px;background:${sc}1a;color:${sc}">Score: ${avg}</span>
      </div>
      <div class="table-wrap">
        <div class="table-head" style="grid-template-columns:1fr 80px 80px 85px 80px 80px 80px 85px 60px 70px">
          <span class="th">Cliente</span><span class="th">CPL Meta</span><span class="th">Seguidores</span><span class="th">Avaliações</span><span class="th">Saldo Meta</span><span class="th">Saldo Google</span><span class="th">CPC Google</span><span class="th">Score Google</span><span class="th">Score</span><span class="th">Status</span>
        </div>
        ${cl.map(c => `<div class="table-row" style="grid-template-columns:1fr 80px 80px 85px 80px 80px 80px 85px 60px 70px" onclick="openClient(${ALL_CLIENTS.indexOf(c)})">
          <div class="td-name">${c.name}</div>
          <div class="td ${c.cpl>38?'red':c.cpl>24?'yellow':'green'}">R$${c.cpl}</div>
          <div class="td"><div>${c.seg.toLocaleString()}</div><div style="font-size:9px;color:var(--green)">+${c.seg_w}/sem</div></div>
          <div class="td"><div>${c.avTotal}</div><div style="font-size:9px;color:var(--text3)">+${c.avWeek}/sem</div></div>
          <div class="td ${c.metaBal<500?'red':c.metaBal<1000?'yellow':''}">R$${c.metaBal.toLocaleString()}</div>
          <div class="td ${c.gAdsBal<400?'red':c.gAdsBal<800?'yellow':''}">R$${c.gAdsBal.toLocaleString()}</div>
          <div class="td">R$${c.gAdsCPC}</div>
          <div class="td"><div style="font-size:11px;font-weight:600;color:${c.gAdsScore>=80?'var(--green)':c.gAdsScore>=60?'var(--yellow)':'var(--red)'}">${c.gAdsScore}</div><div style="font-size:9px;color:${c.gAdsStatus==='ativo'?'var(--green)':'var(--red)'}">${c.gAdsStatus}</div></div>
          <div><div class="score-bar"><div class="strack"><div class="sfill" style="width:${c.score}%;background:${c.score>=70?'var(--green)':c.score>=45?'var(--yellow)':'var(--red)'}"></div></div><div class="snum">${c.score}</div></div></div>
          <div><span class="status-badge ${healthClass(c.score)}">${healthLabel(c.score)}</span></div>
        </div>`).join('')}
      </div>
    </div>`;
  }).join('');
}

function setFilter(f, el) {
  activeFilter = f;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  renderDashboard();
}
function filterSearch(q) { activeSearch = q; renderDashboard(); }

// ── CLIENT MODULES ─────────────────────────────
function miniCard(label, val, valClass = '', sub = '') {
  return `<div class="mini-card"><div class="mini-label">${label}</div><div class="mini-value ${valClass}">${val}</div>${sub ? `<div class="mini-sub">${sub}</div>` : ''}</div>`;
}

function renderClientModules(c, idx) {
  const pp   = c.lma > 0 ? Math.round(((c.lm - c.lma) / c.lma) * 100) : 0;
  const tc   = Math.round((c.lc / Math.max(c.lm, 1)) * 100);
  const dn   = c.nc - c.na;
  const saude = c.health >= 70 ? { label: 'Saudável', cls: 'ic-green', vc: 'green' } : c.health >= 45 ? { label: 'Atenção', cls: 'ic-white', vc: 'yellow' } : { label: 'Crítico', cls: 'ic-red', vc: 'red' };
  const saudeColor = saude.vc === 'green' ? 'var(--green)' : saude.vc === 'yellow' ? 'var(--yellow)' : 'var(--red)';

  document.getElementById('info-principal').innerHTML = `
    <div class="info-card ic-white"><div class="ic-label">Leads Gerados</div><div class="ic-value" style="color:var(--white)">${c.lm}</div><div class="ic-sub">último mês</div><div class="ic-trend ${pp>=0?'trend-up':'trend-dn'}">${pp>=0?'↑':'↓'} ${Math.abs(pp)}% vs anterior</div></div>
    <div class="info-card ic-green"><div class="ic-label">Leads Convertidos</div><div class="ic-value" style="color:var(--green)">${c.lc}</div><div class="ic-sub">novos clientes</div><div class="ic-trend" style="color:var(--green)">${tc}% de conversão</div></div>
    <div class="info-card ic-red"><div class="ic-label">Não Convertidos</div><div class="ic-value" style="color:var(--red)">${c.ln}</div><div class="ic-sub">leads perdidos</div><div class="ic-trend trend-dn">${100-tc}% de perda</div></div>
    <div class="info-card ${saude.cls}"><div class="ic-label">Saúde da Conta</div><div class="ic-value" style="color:${saudeColor};font-size:17px">${saude.label}</div><div style="width:100%;height:2px;background:var(--bg4);border-radius:2px;overflow:hidden;margin-top:10px"><div style="width:${c.health}%;height:100%;background:${saudeColor}"></div></div></div>
    <div class="info-card ic-silver"><div class="ic-label">Novos Clientes</div><div class="ic-value" style="color:var(--silver2)">${c.nc}</div><div class="ic-sub">último mês</div><div class="ic-trend ${dn>=0?'trend-up':'trend-dn'}">${dn>=0?'↑':'↓'} ${Math.abs(dn)} vs anterior</div></div>`;

  // META ADS
  const metaGrid = document.getElementById('meta-metrics');
  metaGrid.innerHTML =
    miniCard('CPL Conversa', 'R$' + c.cpl, c.cpl > 38 ? 'red' : c.cpl > 24 ? 'yellow' : 'green', 'custo/msg') +
    miniCard('Leads / semana', c.leads, c.leads < 15 ? 'yellow' : '', 'conversas') +
    miniCard('Seguidores', c.seg.toLocaleString(), '', '+' + c.seg_w + '/sem') +
    miniCard('Saldo da Conta', 'R$' + c.metaBal.toLocaleString(), c.metaBal < 500 ? 'red' : c.metaBal < 1000 ? 'yellow' : '', 'disponível') +
    miniCard('Visitas no Perfil', c.profVisits.toLocaleString(), 'silver', 'último mês');
  metaGrid.style.gridTemplateColumns = 'repeat(5,1fr)';

  document.getElementById('meta-creative').innerHTML = `<div class="creative-card">
    <div class="creative-thumb"><div class="creative-thumb-inner">🎬</div><div class="creative-play">▶</div></div>
    <div class="creative-info">
      <div class="creative-tag">Melhor criativo ativo</div>
      <div class="creative-name">${c.cri}</div>
      <div class="creative-metrics">
        <div class="cmetric">CPL <span>R$${c.criCPL}</span></div>
        <div class="cmetric">Leads <span>${c.criLeads}</span></div>
        <div class="cmetric">CTR <span>${c.criCTR}%</span></div>
      </div>
    </div>
  </div>`;

  const folData = [
    { name: 'Reels — Transformação',      cost: rndF(0.35, 1.8) },
    { name: 'Criativo Ads — Antes/Depois', cost: rndF(0.55, 2.4) },
    { name: 'Feed — Resultado',            cost: rndF(0.9,  3.2) },
    { name: 'Depoimento em Vídeo',         cost: rndF(1.1,  4.0) },
  ].sort((a, b) => a.cost - b.cost);
  const maxCost = folData[folData.length - 1].cost;
  document.getElementById('meta-followers').innerHTML = folData.map((f, i) => `<div class="fol-row">
    <div class="fol-rank">${i + 1}°</div>
    <div class="fol-name" style="color:${i===0?'var(--white)':'var(--text2)'}">${i===0?'★ ':''}${f.name}</div>
    <div class="fol-bar-wrap"><div class="fol-bar-track"><div class="fol-bar-fill" style="width:${Math.round((1-f.cost/maxCost)*100+20)}%;background:${i===0?'var(--silver)':'var(--silver3)'}"></div></div></div>
    <div class="fol-cost" style="color:${i===0?'var(--white)':'var(--text3)'}">R$${f.cost.toFixed(2)}/seg</div>
  </div>`).join('');

  const moEl = document.getElementById('meta-opt-box');
  if (moEl) {
    const oM = c.optMeta || [
      { name: 'Campanha de Vídeo Mensagem',   days: rnd(0, 8) },
      { name: 'Campanha de Reconhecimento',    days: rnd(0, 6) },
      { name: 'Campanha de Tráfego de Perfil', days: rnd(0, 10) },
    ];
    moEl.innerHTML = `<div class="opt-section"><div class="opt-title">Última otimização das campanhas</div>${
      oM.map(o => `<div class="opt-row"><div class="opt-name">${o.name}</div><div class="opt-days">${optLbl(o.days)}</div><span class="opt-st ${optCls(o.days)}">${optSt(o.days)}</span></div>`).join('')
    }</div>`;
  }

  // GOOGLE ADS
  const gCPL = Math.round(c.gAdsInv / Math.max(c.gAdsLeads, 1));
  const gadsGrid = document.getElementById('gads-metrics');
  gadsGrid.innerHTML =
    miniCard('Investimento', 'R$' + c.gAdsInv, '', 'total') +
    miniCard('CPC', 'R$' + c.gAdsCPC, c.gAdsCPC > 3.5 ? 'red' : c.gAdsCPC > 2 ? 'yellow' : '', 'custo/clique') +
    miniCard('Leads', c.gAdsLeads, 'green', 'conversões') +
    miniCard('CPL Google', 'R$' + gCPL, '', 'custo/lead') +
    miniCard('Saldo Google', 'R$' + c.gAdsBal.toLocaleString(), c.gAdsBal < 400 ? 'red' : c.gAdsBal < 800 ? 'yellow' : '', 'disponível') +
    miniCard('Score da Conta', c.gAdsScore, c.gAdsScore >= 80 ? 'green' : c.gAdsScore >= 60 ? 'yellow' : 'red', 'pontuação');
  gadsGrid.style.gridTemplateColumns = 'repeat(3,1fr)';

  let gAlert = '';
  if (c.gAdsBal < 400)      gAlert = `<div class="gads-alert ga-red">⚠ Saldo crítico — recarregar Google Ads imediatamente (R$${c.gAdsBal})</div>`;
  else if (c.gAdsBal < 800) gAlert = `<div class="gads-alert ga-yellow">⚠ Saldo baixo — atenção ao orçamento Google Ads (R$${c.gAdsBal})</div>`;
  else                       gAlert = `<div class="gads-alert ga-green">✓ Saldo Google Ads adequado (R$${c.gAdsBal})</div>`;
  document.getElementById('gads-alert-section').innerHTML = gAlert;

  const goEl = document.getElementById('gads-opt-box');
  if (goEl) {
    const optGads = c.optGads || [
      { name: 'Palavras-chave', days: rnd(0, 7) },
      { name: 'Anúncios',       days: rnd(0, 7) },
      { name: 'Campanhas',      days: rnd(0, 7) },
    ];
    goEl.innerHTML = `<div class="opt-section"><div class="opt-title">Última otimização</div>${
      optGads.map(o => `<div class="opt-row"><div class="opt-name">${o.name}</div><div class="opt-days">${optLbl(o.days)}</div><span class="opt-st ${optCls(o.days)}">${optSt(o.days)}</span></div>`).join('')
    }</div>`;
  }

  // GOOGLE MEU NEGÓCIO
  document.getElementById('gmn-metrics').innerHTML =
    miniCard('Total Avaliações', c.avTotal, '', 'conta') +
    miniCard('Esta Semana', '+' + c.avWeek, c.avWeek < 4 ? 'yellow' : 'green', '7 dias') +
    miniCard('Este Mês', '+' + c.avMonth, c.avMonth < 12 ? 'yellow' : 'green', '30 dias') +
    miniCard('Nota Média', c.nota + '⭐', c.nota < 4.2 ? 'red' : c.nota < 4.6 ? 'yellow' : 'green', '') +
    miniCard('Postagem', c.post ? 'Feita' : 'Pendente', c.post ? 'green' : 'red', 'semana') +
    miniCard('Respostas', '100%', 'green', 'avaliações');

  renderCS(c, idx);
  renderEditor(c.name);
  renderHist(c.name);
}

// ── CUSTOMER SUCCESS ───────────────────────────
function renderCS(c, idx) {
  if (!WPP_EDIT[idx]) WPP_EDIT[idx] = { out: c.wppOut === 0 ? 'Hoje' : c.wppOut + 'd atrás', in: c.wppIn === 0 ? 'Hoje' : c.wppIn + 'd atrás', status: 'Ativo' };

  const eal = [];
  if (c.wppOut > 6)  eal.push({ c: 'red',    t: `Sem mensagem há ${c.wppOut} dias` });
  if (c.avWeek < 4)  eal.push({ c: 'yellow', t: `Apenas ${c.avWeek} avaliações esta semana` });
  if (!c.plOk)       eal.push({ c: 'red',    t: 'Planilha não preenchida' });
  const openDems = c.dems.filter(d => d.status === 'aberto').length;
  if (openDems)      eal.push({ c: 'yellow', t: `${openDems} demanda(s) em aberto` });
  if (c.pen.length)  eal.push({ c: 'blue',   t: `${c.pen.length} pendência(s) do cliente` });
  document.getElementById('cs-alerts').innerHTML = eal.length
    ? eal.map(a => `<div class="alert-item ai-${a.c}"><div class="ai-dot"></div>${a.t}</div>`).join('')
    : '<div style="font-size:11px;color:var(--green);padding:4px 0;font-weight:500">Nenhum alerta</div>';

  const ws = wppStatus(c.wppOut);
  document.getElementById('cs-whatsapp').innerHTML = `
    <div class="editable-row"><span class="er-label">Última msg enviada</span><span class="er-value" id="wpp-out-${idx}" onclick="editField('wpp-out-${idx}','wppOut',${idx})">${WPP_EDIT[idx].out}</span></div>
    <div class="editable-row"><span class="er-label">Última msg cliente</span><span class="er-value" id="wpp-in-${idx}" onclick="editField('wpp-in-${idx}','wppIn',${idx})">${WPP_EDIT[idx].in}</span></div>
    <div class="editable-row"><span class="er-label">Status</span><span class="status-badge ${ws.c}">${ws.t}</span></div>`;

  const ps = sheetStatus(c.plOk, c.plDays);
  document.getElementById('cs-sheet').innerHTML = `<div class="planilha-status ${ps.c}"><div class="ps-icon">${ps.i}</div><div class="ps-info"><div class="ps-title">${ps.t}</div><div class="ps-date">${c.plOk ? `Atualizada há ${c.plDays} dias` : 'Aguardando preenchimento'}</div></div></div>`;

  document.getElementById('cs-demandas-count').textContent = c.dems.filter(d => d.status !== 'concluido').length || '0';
  document.getElementById('cs-demandas').innerHTML = c.dems.length
    ? c.dems.map(d => `<div class="demand-item"><div class="di-info"><div class="di-title">${d.title}</div><div class="di-meta">${d.resp} · ${d.date}</div></div><div class="di-badge ${demClass(d.status)}">${demLabel(d.status)}</div></div>`).join('')
    : '<div style="font-size:11px;color:var(--text3);padding:4px 0">Sem demandas abertas</div>';

  const pct = Math.min(100, Math.round((c.avWeek / c.avMeta) * 100));
  const ac  = pct >= 80 ? 'var(--green)' : pct >= 50 ? 'var(--yellow)' : 'var(--red)';
  const avBg = pct >= 80 ? 'var(--green-bg)' : pct >= 50 ? 'var(--yellow-bg)' : 'var(--red-bg)';
  document.getElementById('cs-reviews').innerHTML = `
    <div class="aval-nums"><span>Recebidas</span><span>${c.avWeek} / ${c.avMeta}</span></div>
    <div class="aval-track"><div class="aval-fill" style="width:${pct}%;background:${ac}"></div></div>
    <div style="font-size:9px;text-align:right;color:${ac};margin-bottom:6px">${pct}% da meta semanal</div>
    <div class="rotina-card">
      <div class="rotina-label">Rotina de Pedido de Avaliação</div>
      <div class="rotina-row"><span class="rr-label">Último pedido</span><span class="rr-val">${c.avLast === 0 ? 'Hoje' : c.avLast + 'd atrás'}</span></div>
      <div class="rotina-row"><span class="rr-label">Meta semanal</span><span class="rr-val">${c.avMeta} avaliações</span></div>
      <div class="rotina-row"><span class="rr-label">Status da meta</span><span style="font-size:9px;font-weight:700;padding:2px 7px;border-radius:3px;background:${avBg};color:${ac}">${pct>=80?'Atingida':pct>=50?'Em andamento':'Abaixo da meta'}</span></div>
    </div>`;

  document.getElementById('cs-pending').innerHTML = c.pen.length
    ? c.pen.map(p => `<div class="pend-item"><div class="pdot"></div>${p}</div>`).join('')
    : '<div style="font-size:11px;color:var(--green);padding:4px 0;font-weight:500">Sem pendências</div>';

  if (!CHECKS[idx]) CHECKS[idx] = { a: false, b: false, c: false, d: false, e: false };
  renderChecklist(idx);
}

const CHECKLIST_ITEMS = [
  { k: 'a', l: 'Verificar grupo WhatsApp' },
  { k: 'b', l: 'Verificar planilha' },
  { k: 'c', l: 'Engajar pedido de avaliações' },
  { k: 'd', l: 'Verificar demandas abertas' },
  { k: 'e', l: 'Cobrar execução do método' },
];

function renderChecklist(idx) {
  const checkSvg = '<svg width="7" height="5" viewBox="0 0 8 6"><path d="M1 3L3 5L7 1" stroke="#0a0a0b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
  document.getElementById('cs-checklist').innerHTML = CHECKLIST_ITEMS.map(it => {
    const done = CHECKS[idx][it.k];
    return `<div class="check-item" onclick="toggleCheck(${idx},'${it.k}')"><div class="checkbox ${done ? 'checked' : ''}">${done ? checkSvg : ''}</div><div class="check-label ${done ? 'checked' : ''}">${it.l}</div></div>`;
  }).join('');
}

function toggleCheck(idx, key) {
  CHECKS[idx][key] = !CHECKS[idx][key];
  renderChecklist(idx);
}

function editField(elId, field, idx) {
  const el = document.getElementById(elId);
  if (!el) return;
  const current = el.textContent;
  el.outerHTML = `<input class="er-input" id="${elId}" value="${current}" onblur="saveField('${elId}','${field}',${idx})" onkeydown="if(event.key==='Enter')this.blur()"/>`;
  document.getElementById(elId).focus();
}

function saveField(elId, field, idx) {
  const inp = document.getElementById(elId);
  if (!inp) return;
  const val = inp.value;
  if (!WPP_EDIT[idx]) WPP_EDIT[idx] = {};
  WPP_EDIT[idx][field === 'wppOut' ? 'out' : 'in'] = val;
  inp.outerHTML = `<span class="er-value" id="${elId}" onclick="editField('${elId}','${field}',${idx})">${val}</span>`;
}

// ── EDITOR DE VÍDEOS ───────────────────────────
function getEdVids(name) {
  let v = ALL_VIDS.filter(x => x.client === name);
  if (edFilterActive !== 'all') v = v.filter(x => x.type === edFilterActive);
  return v;
}

function renderEditor(name) {
  const v    = getEdVids(name);
  const cols  = ['pendente','edicao','aguardando_aprovacao','aprovado','postado'];
  const lbs   = ['Pendentes','Em Edição','Aguard. Cliente','Aprovado','Postado'];
  const dots  = ['var(--text3)','var(--yellow)','var(--blue)','var(--green)','var(--silver3)'];

  document.getElementById('ed-stats').innerHTML = cols.map((s, i) =>
    `<div class="ed-stat"><div class="ed-stat-val" style="color:${dots[i]}">${v.filter(x => x.status === s).length}</div><div class="ed-stat-label">${lbs[i]}</div></div>`
  ).join('');

  document.getElementById('ed-kanban').innerHTML = cols.map((s, i) => {
    const cards = v.filter(x => x.status === s);
    return `<div class="kanban-col">
      <div class="kanban-header"><div class="kanban-col-dot" style="background:${dots[i]}"></div><div class="kanban-title">${lbs[i]}</div><div class="kanban-count">${cards.length}</div></div>
      <div class="kanban-cards">${cards.length
        ? cards.map(k => `<div class="kcard"><div class="kcard-client">${k.client}</div><div class="kcard-type">${k.type}</div><div class="kcard-footer"><span class="prio-badge prio-${k.prio==='urgente'?'urgent':k.prio==='alta'?'high':'normal'}">${k.prio}</span><span class="editor-name">${k.editor}</span></div><div class="kcard-date">${k.date}</div></div>`).join('')
        : '<div style="font-size:10px;color:var(--text3);text-align:center;padding:5px">—</div>'}</div>
    </div>`;
  }).join('');

  const c = ALL_CLIENTS.find(x => x.name === name);
  const pendCount = v.filter(x => x.status === 'pendente').length;
  const eal = [];
  if (c && c.cpl > 38)      eal.push({ c: 'red',    m: 'CPL alto — criar novo criativo', a: 'Urgente' });
  if (pendCount > 3)         eal.push({ c: 'yellow', m: `${pendCount} criativos pendentes`, a: 'Priorizar' });
  if (v.some(x => x.days > 10)) eal.push({ c: 'yellow', m: 'Criativo parado há 10+ dias', a: 'Verificar' });
  document.getElementById('ed-alerts').innerHTML = eal.length
    ? eal.map(a => `<div class="cral-item ${a.c}"><div class="cdot2" style="background:${a.c==='red'?'var(--red)':'var(--yellow)'}"></div><div class="cral-body"><div class="cral-client">${name}</div><div class="cral-msg ${a.c}">${a.m}</div><div class="cral-action">Ação: ${a.a}</div></div></div>`).join('')
    : '<div style="font-size:11px;color:var(--green);padding:4px 0;font-weight:500">Sem alertas</div>';

  const needed = [
    { t: 'Tráfego',      r: c && c.cpl > 38 ? 'CPL alto' : 'Volume baixo' },
    { t: 'Criativo Ads', r: 'Campanha ativa' },
    { t: 'Before & After', r: 'Engajamento' },
    { t: 'Depoimento',   r: 'Prova social' },
  ];
  document.getElementById('ed-needed').innerHTML = needed.map(n =>
    `<div class="nec-row"><div class="nec-client">${name}</div><div class="nec-type">${n.t}</div><div class="nec-reason">${n.r}</div></div>`
  ).join('');

  const recent = v.filter(x => x.status === 'aprovado' || x.status === 'postado').slice(0, 4);
  document.getElementById('ed-recent').innerHTML = recent.length
    ? recent.map(r => `<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border)"><div style="font-size:11px;font-weight:500;color:var(--text);flex:1">${r.client}</div><div style="font-size:9px;font-style:italic;color:var(--text3)">${r.type}</div><div style="margin-left:auto;display:flex;gap:8px;align-items:center"><div style="font-size:9px;color:var(--text3)">${r.editor}</div><div style="font-size:9px;color:var(--text3)">${r.date}</div><div style="font-size:8px;font-weight:700;padding:2px 6px;border-radius:3px;letter-spacing:.5px;text-transform:uppercase;background:${r.status==='postado'?'var(--blue-bg)':'var(--green-bg)'};color:${r.status==='postado'?'var(--blue)':'var(--green)'}">${r.status==='postado'?'Postado':'Aprovado'}</div></div></div>`).join('')
    : '<div style="font-size:11px;color:var(--text3);padding:4px 0">Nenhum concluído recentemente</div>';
}

function edFilter(f, el) {
  edFilterActive = f;
  document.querySelectorAll('.ef').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  if (currentClientIdx >= 0) renderEditor(ALL_CLIENTS[currentClientIdx].name);
}

// ── HISTÓRICO ──────────────────────────────────
function calcHist(h) {
  const nums  = h.map(x => x.num);
  const best  = h.reduce((a, b) => a.num > b.num ? a : b);
  const worst = h.reduce((a, b) => a.num < b.num ? a : b);
  const avg   = Math.round(nums.reduce((a, b) => a + b, 0) / nums.length);
  const last  = h[h.length - 1];
  const u3    = nums.slice(-3);
  let trend   = 'Estável';
  if (u3.length >= 2) {
    const sd = u3.slice(1).map((v, i) => v - u3[i]).reduce((a, b) => a + b, 0);
    if (sd > 4) trend = 'Crescimento';
    else if (sd < -4) trend = 'Queda';
  }
  return { best, worst, avg, last, trend };
}

function renderHist(name) {
  const h = HIST_DATA[name] || [];
  const { best, worst, avg, last, trend } = calcHist(h);
  const tc = trend === 'Crescimento' ? { bg: 'var(--green-bg)', c: 'var(--green)', i: '↑' } : trend === 'Queda' ? { bg: 'var(--red-bg)', c: 'var(--red)', i: '↓' } : { bg: 'var(--bg4)', c: 'var(--text3)', i: '→' };
  const ld  = last.diff;
  const pct2 = ld !== null ? Math.abs(Math.round((ld / Math.max(h[h.length - 2]?.num || 1, 1)) * 100)) : null;
  const insight = pct2 !== null ? (ld > 0 ? `+${pct2}% vs mês anterior` : `-${pct2}% vs mês anterior`) : 'Primeiro mês';

  document.getElementById('hist-kpis').innerHTML = `
    <div class="hkpi"><div class="hkpi-label">Melhor mês</div><div class="hkpi-value" style="color:var(--white)">${best.num}</div><div class="hkpi-sub">${best.mes}</div></div>
    <div class="hkpi"><div class="hkpi-label">Menor mês</div><div class="hkpi-value" style="color:var(--red)">${worst.num}</div><div class="hkpi-sub">${worst.mes}</div></div>
    <div class="hkpi"><div class="hkpi-label">Média mensal</div><div class="hkpi-value" style="color:var(--silver2)">${avg}</div><div class="hkpi-sub">clientes/mês</div></div>
    <div class="hkpi"><div class="hkpi-label">Último mês</div><div class="hkpi-value" style="color:var(--white)">${last.num}</div><div class="hkpi-sub">${last.mes}</div></div>
    <div class="hkpi"><div class="hkpi-label">Meta mensal</div><div class="hkpi-value" style="color:${last.num>=last.meta?'var(--green)':'var(--yellow)'}">${last.meta}</div><div class="hkpi-sub">${last.num>=last.meta?'Atingida':'Pendente'}</div></div>`;

  document.getElementById('hist-trend').innerHTML = `<div style="width:30px;height:30px;border-radius:6px;background:${tc.bg};display:flex;align-items:center;justify-content:center;font-size:17px;color:${tc.c};flex-shrink:0">${tc.i}</div><div><div style="font-size:12px;font-weight:600;color:${tc.c}">Tendência: ${trend}</div><div style="font-size:10px;color:var(--text3);margin-top:2px">Últimos ${Math.min(3,h.length)} meses</div></div><div style="margin-left:auto;font-size:11px;font-style:italic;color:${ld>0?'var(--green)':ld<0?'var(--red)':'var(--text3)'}">${insight}</div>`;

  renderChart(h);

  const sm = d => d === null ? { c: 'hts-in', t: 'Início' } : d > 5 ? { c: 'hts-cr', t: 'Crescimento' } : d < -3 ? { c: 'hts-qu', t: 'Queda' } : { c: 'hts-es', t: 'Estável' };
  document.getElementById('hist-tbody').innerHTML = h.map((x, i) => {
    const p  = Math.min(100, Math.round((x.num / x.meta) * 100));
    const bc = p >= 100 ? 'var(--green)' : p >= 75 ? 'var(--yellow)' : 'var(--red)';
    const s  = sm(x.diff);
    return `<div class="hist-trow ${i === h.length - 1 ? 'current' : ''}">
      <div class="htm">${x.mes}</div>
      <div class="htn" style="color:${x.num>=x.meta?'var(--white)':'var(--text2)'}">${x.num}</div>
      <div class="htd ${x.diff===null?'ne':x.diff>0?'up':'dn'}">${x.diff===null?'—':x.diff>0?'+'+x.diff:x.diff}</div>
      <div class="htm-bar"><div class="htb-track"><div class="htb-fill" style="width:${p}%;background:${bc}"></div></div><div class="htb-pct">${p}%</div></div>
      <div class="htm-obs">${x.obs||'—'}</div>
      <div><span class="hts-badge ${s.c}">${s.t}</span></div>
    </div>`;
  }).join('');
}

function renderChart(h) {
  const svg = document.getElementById('hist-chart');
  if (!h.length) { svg.innerHTML = ''; return; }
  const W = 700, H = 118, pad = { l: 38, r: 18, t: 14, b: 24 };
  const nums  = h.map(x => x.num), metas = h.map(x => x.meta), all = [...nums, ...metas];
  const minV  = Math.max(0, Math.min(...all) - 8), maxV = Math.max(...all) + 8;
  const xStep = (W - pad.l - pad.r) / (h.length - 1 || 1);
  const yScale = v => pad.t + (H - pad.t - pad.b) * (1 - (v - minV) / (maxV - minV));
  const pts  = h.map((x, i) => ({ x: pad.l + i * xStep, y: yScale(x.num), num: x.num, meta: x.meta, mes: x.mes }));
  const mpts = h.map((x, i) => ({ x: pad.l + i * xStep, y: yScale(x.meta) }));

  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const v = minV + (maxV - minV) * i / 4, y = yScale(v);
    grid += `<line x1="${pad.l}" y1="${y}" x2="${W-pad.r}" y2="${y}" stroke="#d2d2d7" stroke-width="0.5"/><text x="${pad.l-4}" y="${y+3.5}" text-anchor="end" fill="#86868b" font-size="8" font-family="Montserrat" font-weight="600">${Math.round(v)}</text>`;
  }

  function smoothPath(points) {
    if (points.length < 2) return `M${points[0].x},${points[0].y}`;
    let d = `M${points[0].x},${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const cp1x = points[i].x + (points[i+1].x - points[i].x) * 0.45;
      const cp2x = points[i].x + (points[i+1].x - points[i].x) * 0.55;
      d += ` C${cp1x},${points[i].y} ${cp2x},${points[i+1].y} ${points[i+1].x},${points[i+1].y}`;
    }
    return d;
  }

  const linePath = smoothPath(pts);
  const metaPath = smoothPath(mpts);
  const areaPath = linePath + ` L${pts[pts.length-1].x},${H-pad.b} L${pts[0].x},${H-pad.b} Z`;
  const xlabels  = pts.map(p => `<text x="${p.x}" y="${H-pad.b+13}" text-anchor="middle" fill="#5a5a68" font-size="8" font-family="Montserrat" font-weight="600">${p.mes.slice(0,3)}</text>`).join('');
  const dots     = pts.map(p => {
    const col = p.num >= p.meta ? '#e8e8f0' : p.num >= p.meta * 0.8 ? '#d4a017' : '#e05252';
    return `<circle cx="${p.x}" cy="${p.y}" r="4" fill="${col}" stroke="var(--bg)" stroke-width="2"/><text x="${p.x}" y="${p.y-9}" text-anchor="middle" fill="${col}" font-size="9" font-family="Montserrat" font-weight="700">${p.num}</text>`;
  }).join('');

  const gradId = 'cg' + Date.now();
  svg.innerHTML = `<defs>
    <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e8e8f0" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#e8e8f0" stop-opacity="0"/>
    </linearGradient>
  </defs>
  ${grid}
  <path d="${areaPath}" fill="url(#${gradId})"/>
  <path d="${linePath}" fill="none" stroke="#c8c8d4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${metaPath}" fill="none" stroke="#5a5a68" stroke-width="1" stroke-dasharray="4 3"/>
  ${xlabels}${dots}`;
}

function addHistRow() {
  if (currentClientIdx < 0) return;
  const name = ALL_CLIENTS[currentClientIdx].name;
  const mes  = document.getElementById('add-mes').value.trim();
  const num  = parseInt(document.getElementById('add-num').value) || 0;
  const meta = parseInt(document.getElementById('add-meta').value) || 40;
  const obs  = document.getElementById('add-obs').value.trim();
  if (!mes || !num) return;
  const h    = HIST_DATA[name];
  const prev = h.length ? h[h.length - 1].num : null;
  h.push({ mes, num, diff: prev !== null ? num - prev : null, meta, obs });
  ['add-mes','add-num','add-meta','add-obs'].forEach(id => document.getElementById(id).value = '');
  renderHist(name);
}

// ── SCROLL & QUICKNAV ──────────────────────────
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = 52 + 36 + 16;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  document.querySelectorAll('.quicknav-btn').forEach(b => b.classList.remove('active'));
  const map = { 'sec-meta': 'qn-meta', 'sec-google': 'qn-google', 'sec-gmn': 'qn-gmn', 'sec-cs': 'qn-cs', 'sec-videos': 'qn-videos', 'sec-historico': 'qn-historico' };
  const btn = document.getElementById(map[id]);
  if (btn) btn.classList.add('active');
}

(function () {
  let ticking = false;
  const sections = ['sec-meta','sec-google','sec-gmn','sec-cs','sec-videos','sec-historico'];
  const map = { 'sec-meta': 'qn-meta', 'sec-google': 'qn-google', 'sec-gmn': 'qn-gmn', 'sec-cs': 'qn-cs', 'sec-videos': 'qn-videos', 'sec-historico': 'qn-historico' };
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const offset = 52 + 36 + 32;
      let current = null;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) current = id;
      }
      document.querySelectorAll('.quicknav-btn').forEach(b => b.classList.remove('active'));
      if (current && map[current]) document.getElementById(map[current])?.classList.add('active');
      ticking = false;
    });
  }, { passive: true });
})();

// ── CENTRAL OPERACIONAL ────────────────────────
const COLLAB_ROLES = {
  cs:     { label: 'Customer Success',          icon: 'CS',  clients: ['ANNA VAZ','BAAL BEAUTY','CHAPLIN BARBEARIA','DESIDERATA','FRANCK','JOSIEL SOUZA HAIR','JÔ CRISPIM','LUMIERE','MARKOS DOS ANJOS','MAYK','OH HAIR & BEAUTY'] },
  editor: { label: 'Editor de Vídeo',           icon: 'ED',  clients: ['MAYK','OH HAIR & BEAUTY','POLLY COLLOR','PRECIOSA','QUE BELEZA','STAR BEM','CAIUBY HAIR','SEND BEAUTY','DA MATA MOTEL','BELEZA NA CAPITAL','STUDIO 3 IRMAOS','BEAUTY LAB','CARLA','FELIPE HAIR'] },
  meta:   { label: 'Gestor Meta Ads',           icon: 'M',   clients: BNC.slice(0, 11) },
  google: { label: 'Gestor Google Ads',         icon: 'G',   clients: BNC.slice(11) },
  gmn:    { label: 'Gestor Google Meu Negócio', icon: 'GMN', clients: LIGHT.slice(0, 5) },
  social: { label: 'Social Media',              icon: 'SM',  clients: LIGHT.slice(5) },
};

const ICON_STYLES = {
  cs:     { bg: '#e8e8ed',              color: 'var(--silver2)', accent: 'var(--border3)' },
  editor: { bg: '#f0f0f5',              color: 'var(--silver3)', accent: 'var(--silver3)' },
  meta:   { bg: 'rgba(0,113,227,.12)', color: 'var(--blue)',    accent: 'var(--blue)' },
  google: { bg: 'rgba(52,199,89,.12)', color: 'var(--green)',   accent: 'var(--green)' },
  gmn:    { bg: '#e8e8ed',              color: 'var(--silver2)', accent: 'var(--silver2)' },
  social: { bg: 'rgba(168,85,247,.15)', color: '#a855f7',        accent: '#a855f7' },
};

function buildCentralHomeCards() {
  document.getElementById('collab-home-grid').innerHTML = Object.entries(COLLAB_ROLES).map(([key, r]) => {
    const clients = ALL_CLIENTS.filter(c => r.clients.includes(c.name));
    const alerts  = clients.reduce((a, c) => a + c.alerts.length, 0);
    const demands = clients.reduce((a, c) => a + c.dems.filter(d => d.status !== 'concluido').length, 0);
    const s = ICON_STYLES[key];
    return `<div class="central-card" onclick="renderCentral('${key}')">
      <div style="position:absolute;top:0;left:0;right:0;height:2px;background:${s.accent};opacity:.6"></div>
      <div style="display:flex;align-items:center;gap:12px">
        <div class="cc-icon" style="background:${s.bg};color:${s.color}">${r.icon}</div>
        <div><div class="cc-title">${r.label}</div><div class="cc-desc">${clients.length} clientes atribuídos</div></div>
      </div>
      <div class="cc-stats">
        <div class="cc-stat"><div class="cc-stat-val">${clients.length}</div><div class="cc-stat-lbl">Clientes</div></div>
        <div class="cc-stat"><div class="cc-stat-val" style="color:${alerts>0?'var(--red)':'var(--green)'}">${alerts}</div><div class="cc-stat-lbl">Alertas</div></div>
        <div class="cc-stat"><div class="cc-stat-val" style="color:${demands>0?'var(--yellow)':'var(--green)'}">${demands}</div><div class="cc-stat-lbl">Demandas</div></div>
      </div>
    </div>`;
  }).join('');
}

function renderCentral(role) {
  const r = COLLAB_ROLES[role];
  const clients    = ALL_CLIENTS.filter(c => r.clients.includes(c.name));
  const demandas   = clients.flatMap(c => c.dems.filter(d => d.status !== 'concluido').map(d => ({ ...d, clientName: c.name }))).slice(0, 8);
  const pendencias = clients.flatMap(c => c.pen.map(p => ({ text: p, clientName: c.name }))).slice(0, 6);
  const alertsList = clients.flatMap(c => c.alerts.map(a => ({ ...a, clientName: c.name }))).slice(0, 8);
  const checkSvg   = '<svg width="7" height="5" viewBox="0 0 8 6"><path d="M1 3L3 5L7 1" stroke="#0a0a0b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';

  document.getElementById('collab-content').innerHTML = `
    <div style="margin-bottom:16px;padding:14px;background:var(--bg3);border:1px solid var(--border);border-radius:8px;display:flex;align-items:center;gap:12px">
      <div style="width:36px;height:36px;border-radius:8px;background:var(--bg4);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--silver)">${r.icon}</div>
      <div><div style="font-size:14px;font-weight:700;color:var(--white)">${r.label}</div><div style="font-size:11px;color:var(--text3);margin-top:2px">${clients.length} clientes atribuídos</div></div>
      <div style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap">${r.clients.map(n => `<span class="client-chip"><div class="cc-dot" style="background:${(ALL_CLIENTS.find(c => c.name === n)||{score:50}).score >= 70 ? 'var(--green)' : 'var(--yellow)'}"></div>${n.length > 14 ? n.slice(0,14)+'…' : n}</span>`).join('')}</div>
    </div>
    <div class="collab-grid">
      <div class="collab-card">
        <div class="collab-card-title"><div class="cs-icon" style="background:var(--red-bg);color:var(--red)">!</div>Alertas</div>
        ${alertsList.length ? alertsList.map(a => `<div class="alert-item ai-${a.c==='red'?'red':a.c==='yellow'?'yellow':'blue'}"><div class="ai-dot"></div><strong>${a.clientName}:</strong>&nbsp;${a.t}</div>`).join('') : '<div style="font-size:11px;color:var(--green);padding:4px 0;font-weight:500">Nenhum alerta</div>'}
      </div>
      <div class="collab-card">
        <div class="collab-card-title"><div class="cs-icon" style="background:var(--yellow-bg);color:var(--yellow)">D</div>Demandas <span style="margin-left:auto;font-size:9px;padding:1px 6px;border-radius:3px;background:var(--bg4);color:var(--text3);font-weight:600">${demandas.length}</span></div>
        ${demandas.length ? demandas.map(d => `<div class="demand-item"><div class="di-info"><div class="di-title"><strong>${d.clientName}:</strong> ${d.title}</div><div class="di-meta">${d.resp} · ${d.date}</div></div><div class="di-badge ${demClass(d.status)}">${demLabel(d.status)}</div></div>`).join('') : '<div style="font-size:11px;color:var(--text3);padding:4px 0">Sem demandas abertas</div>'}
        <div style="margin-top:8px;padding-top:6px;border-top:1px solid var(--border)"><a href="https://app.clickup.com/90132525012" target="_blank" style="font-size:9px;font-weight:600;color:var(--blue);text-decoration:none;letter-spacing:.5px;text-transform:uppercase">Abrir ClickUp →</a></div>
      </div>
      <div class="collab-card">
        <div class="collab-card-title"><div class="cs-icon" style="background:var(--red-bg);color:var(--red)">P</div>Pendências</div>
        ${pendencias.length ? pendencias.map(p => `<div class="pend-item"><div class="pdot"></div><strong>${p.clientName}:</strong>&nbsp;${p.text}</div>`).join('') : '<div style="font-size:11px;color:var(--green);padding:4px 0;font-weight:500">Sem pendências</div>'}
      </div>
      <div class="collab-card">
        <div class="collab-card-title"><div class="cs-icon" style="background:var(--green-bg);color:var(--green)">✓</div>Checklist do Dia</div>
        ${['Verificar grupos WhatsApp','Enviar relatório semanal','Verificar planilhas de leads','Solicitar avaliações Google','Revisar criativos aprovados'].map(item => `<div class="check-item" onclick="toggleCentralCheck(this)"><div class="checkbox"></div><div class="check-label">${item}</div></div>`).join('')}
      </div>
    </div>`;
}

function toggleCentralCheck(el) {
  const cb  = el.querySelector('.checkbox');
  const lbl = el.querySelector('.check-label');
  const on  = !cb.classList.contains('checked');
  const checkSvg = '<svg width="7" height="5" viewBox="0 0 8 6"><path d="M1 3L3 5L7 1" stroke="#0a0a0b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
  cb.classList.toggle('checked', on);
  cb.innerHTML = on ? checkSvg : '';
  lbl.classList.toggle('checked', on);
}

function switchCollab(role, el) {
  document.querySelectorAll('.collab-tab').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  renderCentral(role);
}

// ── RELATÓRIO ──────────────────────────────────
function gerarRelatorio() {
  if (currentClientIdx < 0) return;
  const c = ALL_CLIENTS[currentClientIdx];
  const hoje     = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  const mesAtual = new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  const saude    = c.health >= 70 ? { l: 'Saudável', cls: 'rpt-st-ok' } : c.health >= 45 ? { l: 'Atenção', cls: 'rpt-st-warn' } : { l: 'Crítico', cls: 'rpt-st-bad' };
  const tc  = Math.round((c.lc / Math.max(c.lm, 1)) * 100);
  const pp  = c.lma > 0 ? Math.round(((c.lm - c.lma) / c.lma) * 100) : 0;
  const gCPL = Math.round(c.gAdsInv / Math.max(c.gAdsLeads, 1));

  const alertas = [];
  if (c.metaBal < 500) alertas.push({ tipo: 'warn', msg: `Saldo Meta Ads crítico — R$${c.metaBal} disponível` });
  if (c.gAdsBal < 400) alertas.push({ tipo: 'warn', msg: `Saldo Google Ads crítico — R$${c.gAdsBal} disponível` });
  if (c.cpl > 38)      alertas.push({ tipo: 'warn', msg: `CPL Meta acima do ideal — R$${c.cpl} por conversa` });
  if (c.nota < 4.2)    alertas.push({ tipo: 'warn', msg: `Nota Google Meu Negócio baixa — ${c.nota}⭐` });
  if (c.wppOut > 6)    alertas.push({ tipo: 'warn', msg: `Sem mensagem no WhatsApp há ${c.wppOut} dias` });
  if (!alertas.length) alertas.push({ tipo: 'ok',   msg: 'Todos os indicadores dentro do esperado' });

  const hist     = c.hist || [];
  const histRows = hist.slice(-6).reverse().map(h => {
    const diff  = h.diff !== undefined ? h.diff : 0;
    const pct   = h.meta > 0 ? Math.round((h.val / h.meta) * 100) : 0;
    const stCls = h.status === 'crescimento' ? 'rpt-st-ok' : h.status === 'queda' ? 'rpt-st-bad' : 'rpt-st-blue';
    const stLbl = h.status === 'crescimento' ? 'Crescimento' : h.status === 'queda' ? 'Queda' : h.status || '—';
    return `<tr>
      <td>${h.mes || '—'}</td>
      <td style="color:#22c55e;font-weight:600">${h.val || 0}</td>
      <td style="color:${diff >= 0 ? '#22c55e' : '#ef4444'}">${diff >= 0 ? '+' : ''}${diff}</td>
      <td>${pct}%</td>
      <td><span class="rpt-st ${stCls}">${stLbl}</span></td>
    </tr>`;
  }).join('');

  const html = `
  <div class="rpt-header">
    <div>
      <div class="rpt-title">${c.name}</div>
      <div class="rpt-sub">Relatório de Performance · ${mesAtual}</div>
    </div>
    <div style="text-align:right">
      <span class="rpt-badge ${c.cat === 'BNC' ? 'rpt-badge-bnc' : 'rpt-badge-light'}">${c.cat === 'BNC' ? 'BNC MÉTODO' : 'BNC LIGHT'}</span>
      <div style="font-size:10px;color:#3f3f46;margin-top:6px">Gerado em ${hoje}</div>
      <div style="font-size:10px;color:#3f3f46;margin-top:2px">por ${currentUser ? currentUser.name : 'BNC'}</div>
    </div>
  </div>
  <div class="rpt-section">
    <div class="rpt-section-title">Resumo Geral</div>
    <div class="rpt-kpi-grid">
      <div class="rpt-kpi"><div class="rpt-kpi-label">Leads gerados</div><div class="rpt-kpi-value">${c.lm}</div><div class="rpt-kpi-sub ${pp>=0?'rpt-green':'rpt-red'}">${pp>=0?'↑':'↓'} ${Math.abs(pp)}% vs anterior</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Leads convertidos</div><div class="rpt-kpi-value rpt-green">${c.lc}</div><div class="rpt-kpi-sub">${tc}% de conversão</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Não convertidos</div><div class="rpt-kpi-value rpt-red">${c.ln}</div><div class="rpt-kpi-sub">${100-tc}% de perda</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Saúde da conta</div><div class="rpt-kpi-value" style="font-size:14px"><span class="rpt-st ${saude.cls}">${saude.l}</span></div><div class="rpt-kpi-sub">${c.health}/100</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Novos clientes</div><div class="rpt-kpi-value">${c.nc}</div><div class="rpt-kpi-sub">último mês</div></div>
    </div>
  </div>
  <div class="rpt-section">
    <div class="rpt-section-title">Alertas & Status</div>
    ${alertas.map(a => `<div class="rpt-alert rpt-alert-${a.tipo==='warn'?'warn':'ok'}">${a.tipo==='warn'?'⚠':'✓'} ${a.msg}</div>`).join('')}
  </div>
  <div class="rpt-section">
    <div class="rpt-section-title">Meta Ads</div>
    <div class="rpt-kpi-grid">
      <div class="rpt-kpi"><div class="rpt-kpi-label">CPL conversa</div><div class="rpt-kpi-value ${c.cpl>38?'rpt-red':c.cpl>24?'rpt-yellow':'rpt-green'}">R$${c.cpl}</div><div class="rpt-kpi-sub">custo/msg</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Leads / semana</div><div class="rpt-kpi-value">${c.leads}</div><div class="rpt-kpi-sub">conversas</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Seguidores</div><div class="rpt-kpi-value" style="font-size:16px">${c.seg.toLocaleString('pt-BR')}</div><div class="rpt-kpi-sub rpt-green">+${c.seg_w}/sem</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Saldo da conta</div><div class="rpt-kpi-value ${c.metaBal<500?'rpt-red':c.metaBal<1000?'rpt-yellow':''}">R$${c.metaBal.toLocaleString('pt-BR')}</div><div class="rpt-kpi-sub">disponível</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Visitas no perfil</div><div class="rpt-kpi-value" style="font-size:16px">${c.profVisits.toLocaleString('pt-BR')}</div><div class="rpt-kpi-sub">último mês</div></div>
    </div>
    <div style="background:#18181b;border:0.5px solid #1e1e22;border-radius:8px;padding:12px">
      <div style="font-size:9px;color:#52525b;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:8px;font-weight:600">Melhor Criativo Ativo</div>
      <div style="font-size:13px;font-weight:600;color:#fff;margin-bottom:6px">${c.cri}</div>
      <div style="display:flex;gap:16px">
        <span style="font-size:11px;color:#71717a">CPL <strong style="color:#fff">R$${c.criCPL}</strong></span>
        <span style="font-size:11px;color:#71717a">Leads <strong style="color:#22c55e">${c.criLeads}</strong></span>
        <span style="font-size:11px;color:#71717a">CTR <strong style="color:#fff">${c.criCTR}%</strong></span>
      </div>
    </div>
  </div>
  <div class="rpt-section">
    <div class="rpt-section-title">Google Ads</div>
    <div class="rpt-kpi-grid-3" style="grid-template-columns:repeat(3,1fr)">
      <div class="rpt-kpi"><div class="rpt-kpi-label">Investimento</div><div class="rpt-kpi-value">R$${c.gAdsInv.toLocaleString('pt-BR')}</div><div class="rpt-kpi-sub">total</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">CPC</div><div class="rpt-kpi-value ${c.gAdsCPC>3.5?'rpt-red':c.gAdsCPC>2?'rpt-yellow':''}">R$${c.gAdsCPC}</div><div class="rpt-kpi-sub">custo/clique</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Leads</div><div class="rpt-kpi-value rpt-green">${c.gAdsLeads}</div><div class="rpt-kpi-sub">conversões</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">CPL Google</div><div class="rpt-kpi-value">R$${gCPL}</div><div class="rpt-kpi-sub">custo/lead</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Saldo Google</div><div class="rpt-kpi-value ${c.gAdsBal<400?'rpt-red':c.gAdsBal<800?'rpt-yellow':''}">R$${c.gAdsBal.toLocaleString('pt-BR')}</div><div class="rpt-kpi-sub">disponível</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Score da conta</div><div class="rpt-kpi-value ${c.gAdsScore>=80?'rpt-green':c.gAdsScore>=60?'rpt-yellow':'rpt-red'}">${c.gAdsScore}</div><div class="rpt-kpi-sub">/ 100 pontos</div></div>
    </div>
  </div>
  <div class="rpt-section">
    <div class="rpt-section-title">Google Meu Negócio</div>
    <div class="rpt-kpi-grid-4" style="grid-template-columns:repeat(4,1fr)">
      <div class="rpt-kpi"><div class="rpt-kpi-label">Total avaliações</div><div class="rpt-kpi-value">${c.avTotal}</div><div class="rpt-kpi-sub">na conta</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Esta semana</div><div class="rpt-kpi-value ${c.avWeek<4?'rpt-yellow':'rpt-green'}">+${c.avWeek}</div><div class="rpt-kpi-sub">7 dias</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Nota média</div><div class="rpt-kpi-value ${c.nota<4.2?'rpt-red':c.nota<4.6?'rpt-yellow':'rpt-green'}">${c.nota} ⭐</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Postagem</div><div class="rpt-kpi-value" style="font-size:13px"><span class="rpt-st ${c.post?'rpt-st-ok':'rpt-st-bad'}">${c.post?'Feita':'Pendente'}</span></div><div class="rpt-kpi-sub">semana atual</div></div>
    </div>
  </div>
  <div class="rpt-section">
    <div class="rpt-section-title">Customer Success</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:12px">
      <div class="rpt-kpi"><div class="rpt-kpi-label">WhatsApp — última msg enviada</div><div class="rpt-kpi-value ${c.wppOut>6?'rpt-red':c.wppOut>3?'rpt-yellow':'rpt-green'}" style="font-size:16px">${c.wppOut===0?'Hoje':c.wppOut+'d atrás'}</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">WhatsApp — última msg cliente</div><div class="rpt-kpi-value" style="font-size:16px">${c.wppIn===0?'Hoje':c.wppIn+'d atrás'}</div></div>
      <div class="rpt-kpi"><div class="rpt-kpi-label">Demandas abertas</div><div class="rpt-kpi-value ${(c.dems||[]).filter(d=>d.status!=='concluido').length>0?'rpt-yellow':'rpt-green'}" style="font-size:20px">${(c.dems||[]).filter(d=>d.status!=='concluido').length}</div></div>
    </div>
    ${(c.dems && c.dems.length > 0) ? `<table class="rpt-table">
      <tr><th>Demanda</th><th>Responsável</th><th>Status</th></tr>
      ${c.dems.map(d => `<tr><td>${d.title}</td><td>${d.resp||'—'}</td><td><span class="rpt-st ${d.status==='concluido'?'rpt-st-ok':d.status==='andamento'?'rpt-st-blue':'rpt-st-warn'}">${d.status==='concluido'?'Concluído':d.status==='andamento'?'Em andamento':d.status==='aguardando'?'Aguard. cliente':'Aberto'}</span></td></tr>`).join('')}
    </table>` : '<div style="font-size:12px;color:#52525b;padding:8px 0">Sem demandas abertas</div>'}
  </div>
  ${hist.length > 0 ? `<div class="rpt-section">
    <div class="rpt-section-title">Histórico de Novos Clientes</div>
    <table class="rpt-table">
      <tr><th>Mês</th><th>Novos Clientes</th><th>Diferença</th><th>vs Meta</th><th>Status</th></tr>
      ${histRows}
    </table>
  </div>` : ''}
  <div class="rpt-footer">
    <div class="rpt-footer-logo">BNC — Beleza na Capital</div>
    <div class="rpt-footer-date">Relatório gerado em ${hoje} · ${currentUser ? currentUser.name : 'BNC'}</div>
  </div>`;

  document.getElementById('report-content').innerHTML = html;
  document.getElementById('report-modal').classList.add('open');
}

function closeReport()  { document.getElementById('report-modal').classList.remove('open'); }
function printReport()  { window.print(); }

document.addEventListener('click', e => {
  if (e.target.id === 'report-modal') closeReport();
});

// ── FICHA DO CLIENTE (Supabase) ────────────────
let _db = null;
function getDB() {
  if (!_db) _db = window.supabase.createClient(
    'https://avalgvifigwewomnnvsw.supabase.co',
    'sb_publishable_F8eGGJd4TUBhwKny5g4PGg_671lOb9I'
  );
  return _db;
}

async function loadFicha(nome) {
  try {
    const { data, error } = await getDB().from('fichas_clientes').select('*').eq('cliente', nome).maybeSingle();
    if (error) { console.error('loadFicha:', error); return {}; }
    return data || {};
  } catch (e) { return {}; }
}

async function openFicha() {
  if (currentClientIdx < 0) return;
  const c = ALL_CLIENTS[currentClientIdx];
  document.getElementById('ficha-client-title').textContent = c.name + ' — Ficha';
  document.getElementById('ficha-modal').classList.add('open');
  document.querySelectorAll('.ficha-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.ficha-panel').forEach(p => p.classList.remove('active'));
  document.querySelector('.ficha-tab').classList.add('active');
  document.getElementById('ft-info').classList.add('active');
  document.querySelectorAll('.ficha-saved').forEach(s => s.style.display = 'none');
  const d = await loadFicha(c.name);
  const map = {
    'fi-razao': d.razao, 'fi-fantasia': d.fantasia || c.name, 'fi-cnpj': d.cnpj, 'fi-cpf': d.cpf,
    'fi-end': d.endereco, 'fi-cidade': d.cidade, 'fi-cep': d.cep,
    'fi-resp': d.responsavel, 'fi-wpp': d.whatsapp, 'fi-email': d.email, 'fi-ig': d.instagram,
    'fi-plano': d.plano || (c.cat === 'BNC' ? 'BNC Método' : c.cat === 'LIGHT' ? 'BNC Light' : 'Social Media'),
    'fi-valor': d.valor, 'fi-venc': d.vencimento, 'fi-inicio': d.inicio, 'fi-renov': d.renovacao, 'fi-status': d.status_contrato || 'Ativo',
    'fc-site-url': d.site_url, 'fc-site-user': d.site_user, 'fc-site-pass': d.site_pass, 'fc-site-plat': d.site_plat,
    'fc-email': d.g_email, 'fc-email-pass': d.g_pass, 'fc-email-rec': d.g_rec,
    'fc-ig-user': d.ig_user, 'fc-ig-pass': d.ig_pass, 'fc-fb-user': d.fb_user, 'fc-fb-pass': d.fb_pass,
    'fc-wpp-num': d.wpp_num, 'fc-wpp-2fa': d.wpp_2fa,
    'fc-bm-id': d.bm_id, 'fc-aa-id': d.aa_id, 'fc-pixel': d.pixel, 'fc-fb-page': d.fb_page, 'fc-ig-page': d.ig_page,
    'fc-meta-pay': d.meta_pay, 'fc-meta-limit': d.meta_limit, 'fc-meta-tz': d.meta_tz,
    'fc-gads-id': d.gads_id, 'fc-gads-email': d.gads_email, 'fc-gads-mcc': d.gads_mcc,
    'fc-gads-pay': d.gads_pay, 'fc-gads-limit': d.gads_limit, 'fc-ga-id': d.ga_id, 'fc-gtm-id': d.gtm_id,
    'fc-gmn-id': d.gmn_id, 'fc-gmn-name': d.gmn_name, 'fc-gmn-url': d.gmn_url,
    'fc-gmn-email': d.gmn_email, 'fc-gmn-cat': d.gmn_cat, 'fc-gmn-tel': d.gmn_tel, 'fc-gmn-status': d.gmn_status || '',
    'fc-obs': d.obs, 'fc-hist': d.historico, 'fc-obj': d.objetivos,
  };
  Object.entries(map).forEach(([id, val]) => { const el = document.getElementById(id); if (el) el.value = val || ''; });
}

async function saveFicha(section) {
  if (currentClientIdx < 0) return;
  const nome = ALL_CLIENTS[currentClientIdx].name;
  const secs = {
    info:   { razao:'fi-razao', fantasia:'fi-fantasia', cnpj:'fi-cnpj', cpf:'fi-cpf', endereco:'fi-end', cidade:'fi-cidade', cep:'fi-cep', responsavel:'fi-resp', whatsapp:'fi-wpp', email:'fi-email', instagram:'fi-ig', plano:'fi-plano', valor:'fi-valor', vencimento:'fi-venc', inicio:'fi-inicio', renovacao:'fi-renov', status_contrato:'fi-status' },
    cred:   { site_url:'fc-site-url', site_user:'fc-site-user', site_pass:'fc-site-pass', site_plat:'fc-site-plat', g_email:'fc-email', g_pass:'fc-email-pass', g_rec:'fc-email-rec', ig_user:'fc-ig-user', ig_pass:'fc-ig-pass', fb_user:'fc-fb-user', fb_pass:'fc-fb-pass', wpp_num:'fc-wpp-num', wpp_2fa:'fc-wpp-2fa' },
    meta:   { bm_id:'fc-bm-id', aa_id:'fc-aa-id', pixel:'fc-pixel', fb_page:'fc-fb-page', ig_page:'fc-ig-page', meta_pay:'fc-meta-pay', meta_limit:'fc-meta-limit', meta_tz:'fc-meta-tz' },
    google: { gads_id:'fc-gads-id', gads_email:'fc-gads-email', gads_mcc:'fc-gads-mcc', gads_pay:'fc-gads-pay', gads_limit:'fc-gads-limit', ga_id:'fc-ga-id', gtm_id:'fc-gtm-id' },
    gmn:    { gmn_id:'fc-gmn-id', gmn_name:'fc-gmn-name', gmn_url:'fc-gmn-url', gmn_email:'fc-gmn-email', gmn_cat:'fc-gmn-cat', gmn_tel:'fc-gmn-tel', gmn_status:'fc-gmn-status' },
    obs:    { obs:'fc-obs', historico:'fc-hist', objetivos:'fc-obj' },
  };
  const fields = { cliente: nome };
  if (secs[section]) Object.entries(secs[section]).forEach(([k, id]) => { const el = document.getElementById(id); if (el) fields[k] = el.value; });
  const savedEl = document.getElementById('saved-' + section);
  try {
    const { error } = await getDB().from('fichas_clientes').upsert(fields, { onConflict: 'cliente' });
    if (error) throw error;
    if (savedEl) { savedEl.textContent = '✓ Salvo com sucesso'; savedEl.style.color = '#22c55e'; savedEl.style.display = 'block'; setTimeout(() => savedEl.style.display = 'none', 2500); }
  } catch (e) {
    console.error('saveFicha:', e);
    if (savedEl) { savedEl.textContent = '✗ Erro: ' + e.message; savedEl.style.color = '#ef4444'; savedEl.style.display = 'block'; setTimeout(() => savedEl.style.display = 'none', 4000); }
  }
}

function closeFicha() { document.getElementById('ficha-modal').classList.remove('open'); }

function switchFichaTab(el, id) {
  document.querySelectorAll('.ficha-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.ficha-panel').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  document.getElementById(id).classList.add('active');
}

function copyVal(id) {
  const el = document.getElementById(id);
  if (!el || !el.value) return;
  navigator.clipboard.writeText(el.value).then(() => {
    const btn = el.nextElementSibling;
    if (btn && btn.classList.contains('cred-copy')) {
      btn.textContent = '✓';
      setTimeout(() => btn.textContent = 'copiar', 1500);
    }
  });
}

document.addEventListener('click', e => { if (e.target.id === 'ficha-modal') closeFicha(); });

// ── RELATÓRIOS DASHBOARD ───────────────────────
let _rptFilter = 'all';

function setRptFilter(cat, btn) {
  _rptFilter = cat;
  document.querySelectorAll('.rpt-tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  buildRelatorios();
}

function buildRelatorios() {
  let clients = ALL_CLIENTS.filter(c => {
    if (c.cat === 'BNC'  && _rptFilter !== 'all' && _rptFilter !== 'BNC')    return false;
    if (c.cat === 'LIGHT' && _rptFilter !== 'all' && _rptFilter !== 'LIGHT') return false;
    if (c.cat === 'SOCIAL' && _rptFilter !== 'all' && _rptFilter !== 'SOCIAL') return false;
    return true;
  });

  const total      = clients.length;
  const ok         = clients.filter(c => c.score >= 70).length;
  const atencao    = clients.filter(c => c.score >= 45 && c.score < 70).length;
  const criticos   = clients.filter(c => c.score < 45).length;
  const alertas    = clients.reduce((a, c) => a + c.alerts.length, 0);
  const demandas   = clients.reduce((a, c) => a + c.dems.filter(d => d.status !== 'concluido').length, 0);

  document.getElementById('rpt-dash-metrics').innerHTML = `
    <div class="mc"><div class="mc-accent" style="background:var(--blue)"></div><div class="mc-label">Total Clientes</div><div class="mc-value blue">${total}</div></div>
    <div class="mc"><div class="mc-accent" style="background:var(--green)"></div><div class="mc-label">Saudáveis</div><div class="mc-value green">${ok}</div></div>
    <div class="mc"><div class="mc-accent" style="background:var(--yellow)"></div><div class="mc-label">Atenção</div><div class="mc-value" style="color:var(--yellow)">${atencao}</div></div>
    <div class="mc"><div class="mc-accent" style="background:var(--red)"></div><div class="mc-label">Críticos</div><div class="mc-value red">${criticos}</div></div>
    <div class="mc"><div class="mc-accent" style="background:var(--red)"></div><div class="mc-label">Alertas</div><div class="mc-value red">${alertas}</div></div>
    <div class="mc"><div class="mc-accent" style="background:var(--yellow)"></div><div class="mc-label">Demandas</div><div class="mc-value" style="color:var(--yellow)">${demandas}</div></div>
  `;

  const rows = clients.map(c => {
    const catLabel = c.cat === 'BNC' ? 'BNC Método' : c.cat === 'LIGHT' ? 'BNC Light' : 'Social Media';
    const catColor = c.cat === 'BNC' ? 'var(--white)' : c.cat === 'LIGHT' ? '#f59e0b' : '#a855f7';
    const pendDems = c.dems.filter(d => d.status !== 'concluido').length;
    const scoreColor = c.score >= 70 ? 'var(--green)' : c.score >= 45 ? 'var(--yellow)' : 'var(--red)';
    const statusCls  = c.score >= 70 ? 'sb-ok' : c.score >= 45 ? 'sb-warn' : 'sb-bad';
    const statusLbl  = c.score >= 70 ? 'OK' : c.score >= 45 ? 'Atenção' : 'Crítico';
    const idx = ALL_CLIENTS.indexOf(c);
    return `<div class="table-row rpt-row">
      <div class="td-name">${c.name}</div>
      <div class="td" style="color:${catColor};font-weight:600">${catLabel}</div>
      <div class="td"><span style="color:${scoreColor};font-weight:700">${c.score}</span><span style="color:var(--text3)">/100</span></div>
      <div class="td ${c.alerts.length > 0 ? 'red' : 'green'}">${c.alerts.length}</div>
      <div class="td ${pendDems > 0 ? 'yellow' : ''}">${pendDems}</div>
      <div class="td"><span class="status-badge ${statusCls}">${statusLbl}</span></div>
      <div class="td" style="display:flex;gap:6px">
        <button class="btn" onclick="openClient(${idx});showView('client')" style="font-size:9px;padding:3px 9px">Ver</button>
        <button class="btn primary" onclick="openClient(${idx});gerarRelatorio()" style="font-size:9px;padding:3px 9px">Relatório</button>
      </div>
    </div>`;
  }).join('');

  document.getElementById('rpt-dash-table').innerHTML = `
    <div class="table-wrap">
      <div class="table-head rpt-row"><div class="th">Cliente</div><div class="th">Categoria</div><div class="th">Score</div><div class="th">Alertas</div><div class="th">Demandas</div><div class="th">Status</div><div class="th">Ações</div></div>
      ${rows}
    </div>`;
}

// ── INIT ───────────────────────────────────────
buildNav();
renderDashboard();
