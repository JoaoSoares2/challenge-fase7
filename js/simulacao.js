// Simulação simples: projetos, KPIs e sugestões (client-side, sem backend)
const projects = [
  { id: 'P-100', name: 'Edifício Alpha', type: 'Elevador', status: 'Em andamento', progress: 62, risk: 12, costVar: -3 },
  { id: 'P-101', name: 'Shopping Central', type: 'Escada Rolante', status: 'Concluído', progress: 100, risk: 0, costVar: -1 },
  { id: 'P-102', name: 'Torre Beta', type: 'Elevador', status: 'Risco de atraso', progress: 38, risk: 55, costVar: 12 },
  { id: 'P-103', name: 'Hospital São Lucas', type: 'Elevador', status: 'Em andamento', progress: 47, risk: 25, costVar: 4 }
];

function el(id){ return document.getElementById(id) }

function renderProjectOptions(){
  const sel = el('projectSelect');
  projects.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = `${p.id} — ${p.name}`;
    sel.appendChild(opt);
  });
}

function renderKPIs(p){
  const kpiGrid = el('kpiGrid');
  kpiGrid.innerHTML = '';
  const kpis = [
    { label: 'Progresso', value: `${p.progress}%` },
    { label: 'Risco (%)', value: `${p.risk}%` },
    { label: 'Variação de Custo', value: `${p.costVar}%` },
    { label: 'Status', value: p.status }
  ];
  kpis.forEach(k=>{
    const node = document.createElement('div');
    node.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.02), transparent)';
    node.style.padding = '12px';
    node.style.borderRadius = '8px';
    node.innerHTML = `<strong style="display:block;color:#fff">${k.value}</strong><small style="color:var(--muted)">${k.label}</small>`;
    kpiGrid.appendChild(node);
  });
}

function renderProjectInfo(p){
  const container = el('projectInfo');
  container.innerHTML = `
    <p style="color:var(--muted)"><strong>ID:</strong> ${p.id}</p>
    <p style="color:var(--muted)"><strong>Nome:</strong> ${p.name}</p>
    <p style="color:var(--muted)"><strong>Tipo:</strong> ${p.type}</p>
    <p style="margin-top:8px"><strong>Status atual:</strong> <span style="color:${p.risk>40 ? '#ffbaba' : (p.status==='Concluído'?'#b2f5c7':'#fff')}">${p.status}</span></p>
    <div style="margin-top:12px">
      <label style="display:block;color:var(--muted);font-size:0.95rem">Linha do tempo (simulada)</label>
      <progress value="${p.progress}" max="100" style="width:100%;height:12px;border-radius:8px"></progress>
    </div>
  `;
}

function renderSuggestions(p){
  const ul = el('suggestions');
  ul.innerHTML = '';
  const suggestions = [];
  if(p.risk > 40) suggestions.push('Reavaliar cronograma e priorizar entregas críticas.');
  if(p.progress < 50) suggestions.push('Aumentar equipes nos próximos 2 semanas para recuperar atraso.');
  if(p.costVar > 5) suggestions.push('Negociar fornecedores e revisar compras para conter custos.');
  if(p.status === 'Concluído') suggestions.push('Registrar lições aprendidas e otimizar checklist.');
  if(suggestions.length === 0) suggestions.push('Projeto dentro do esperado — manter monitoramento semanal.');

  suggestions.forEach(s=>{
    const li = document.createElement('li');
    li.textContent = s;
    ul.appendChild(li);
  });
}

function renderSummary(p){
  el('summary').textContent = `${p.name} — Progresso: ${p.progress}%. Risco: ${p.risk}%. Situação: ${p.status}.`;
}

function onProjectChange(){
  const sel = el('projectSelect');
  const id = sel.value;
  const p = projects.find(x=>x.id===id) || projects[0];
  renderProjectInfo(p);
  renderKPIs(p);
  renderSuggestions(p);
  renderSummary(p);
}

document.addEventListener('DOMContentLoaded', ()=>{
  if(!el('projectSelect')) return;
  renderProjectOptions();
  el('projectSelect').addEventListener('change', onProjectChange);
  el('projectSelect').value = projects[0].id;
  onProjectChange();
});