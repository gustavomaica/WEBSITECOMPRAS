const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

const tabs = [...document.querySelectorAll('.tab')];
const panels = [...document.querySelectorAll('.panel')];

function setActiveTab(tabName) {
  tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.tab === tabName));
  panels.forEach((panel) => panel.classList.toggle('active', panel.id === tabName));
}

tabs.forEach((tab) => tab.addEventListener('click', () => setActiveTab(tab.dataset.tab)));

function num(id) {
  return Number(document.getElementById(id).value || 0);
}

function setResult(id, text) {
  document.getElementById(id).textContent = text;
}

document.querySelector('[data-action="calc-simples"]').addEventListener('click', () => {
  const receita = num('simplesReceita');
  const anexo = Number(document.getElementById('simplesAnexo').value);

  if (receita <= 0) {
    setResult('simplesResult', 'Informe uma receita válida.');
    return;
  }

  const aliquota = anexo === 1 ? 0.06 : anexo === 3 ? 0.112 : 0.155;
  const imposto = receita * aliquota;
  setResult(
    'simplesResult',
    `Alíquota estimada: ${(aliquota * 100).toFixed(2)}%. DAS aproximado: ${money.format(imposto)}.`
  );
});

document.querySelector('[data-action="calc-prolabore"]').addEventListener('click', () => {
  const lucro = num('plLucro');
  const prolabore = num('plProlabore');
  const inssAliquota = num('plInss') / 100;

  if (lucro <= 0 || prolabore < 0) {
    setResult('prolaboreResult', 'Preencha lucro e pró-labore com valores válidos.');
    return;
  }

  const inss = prolabore * inssAliquota;
  const distribuicao = Math.max(lucro - prolabore - inss, 0);
  setResult(
    'prolaboreResult',
    `INSS estimado: ${money.format(inss)}. Lucro disponível para distribuição: ${money.format(distribuicao)}.`
  );
});

document.querySelector('[data-action="calc-equilibrio"]').addEventListener('click', () => {
  const fixos = num('peFixos');
  const preco = num('pePreco');
  const variavel = num('peVariavel');

  if (fixos <= 0 || preco <= 0 || variavel < 0 || variavel >= preco) {
    setResult('equilibrioResult', 'Revise os dados. O preço deve ser maior que o custo variável.');
    return;
  }

  const margemUnit = preco - variavel;
  const qtd = fixos / margemUnit;
  const faturamento = qtd * preco;

  setResult(
    'equilibrioResult',
    `Ponto de equilíbrio: ${qtd.toFixed(2)} unidades. Faturamento mínimo: ${money.format(faturamento)}.`
  );
});

document.querySelector('[data-action="calc-margem"]').addEventListener('click', () => {
  const faturamento = num('mcFaturamento');
  const variaveis = num('mcVariaveis');

  if (faturamento <= 0 || variaveis < 0 || variaveis > faturamento) {
    setResult('margemResult', 'Revise os dados. Custos variáveis não podem superar faturamento.');
    return;
  }

  const margemValor = faturamento - variaveis;
  const margemPerc = (margemValor / faturamento) * 100;

  setResult(
    'margemResult',
    `Margem de contribuição: ${money.format(margemValor)} (${margemPerc.toFixed(2)}%).`
  );
});

const assinaturaStatus = document.getElementById('assinaturaStatus');
document.querySelectorAll('[data-action="assinar"]').forEach((button) => {
  button.addEventListener('click', () => {
    const plan = button.dataset.plan;
    localStorage.setItem('contabilcalc_plan', plan);
    assinaturaStatus.innerHTML = `Plano selecionado: <span class="status">${plan}</span> (simulação local).`;
  });
});

const uploadForm = document.getElementById('uploadForm');
const uploadList = document.getElementById('uploadList');

function getUploads() {
  return JSON.parse(localStorage.getItem('contabilcalc_uploads') || '[]');
}

function renderUploads() {
  const uploads = getUploads();
  uploadList.innerHTML = '';

  if (!uploads.length) {
    uploadList.innerHTML = '<li>Nenhuma solicitação salva ainda.</li>';
    return;
  }

  uploads.forEach((item) => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${item.nome}</strong> · ${item.categoria}<br>${item.descricao || 'Sem descrição'}<br><small>Arquivo: ${item.arquivo || 'não informado'}</small>`;
    uploadList.appendChild(li);
  });
}

uploadForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const nome = document.getElementById('uplNome').value.trim();
  const categoria = document.getElementById('uplCategoria').value.trim();
  const descricao = document.getElementById('uplDescricao').value.trim();
  const arquivoInput = document.getElementById('uplArquivo');
  const arquivo = arquivoInput.files[0]?.name || '';

  const uploads = getUploads();
  uploads.unshift({ nome, categoria, descricao, arquivo, em: new Date().toISOString() });
  localStorage.setItem('contabilcalc_uploads', JSON.stringify(uploads));
  uploadForm.reset();
  renderUploads();
});

const clienteForm = document.getElementById('clienteForm');
const taskList = document.getElementById('taskList');

function getTasks() {
  return JSON.parse(localStorage.getItem('contabilcalc_tasks') || '[]');
}

function renderTasks() {
  const tasks = getTasks();
  taskList.innerHTML = '';

  if (!tasks.length) {
    taskList.innerHTML = '<li>Nenhuma tarefa aberta.</li>';
    return;
  }

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.innerHTML = `#${index + 1} <strong>${task.cliente}</strong> · ${task.solicitacao} <span class="badge">${task.prioridade}</span>`;
    taskList.appendChild(li);
  });
}

clienteForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const cliente = document.getElementById('cliNome').value.trim();
  const solicitacao = document.getElementById('cliSolicitacao').value.trim();
  const prioridade = document.getElementById('cliPrioridade').value;

  const tasks = getTasks();
  tasks.unshift({ cliente, solicitacao, prioridade, em: new Date().toISOString() });
  localStorage.setItem('contabilcalc_tasks', JSON.stringify(tasks));
  clienteForm.reset();
  renderTasks();
});

document.getElementById('clearTasks').addEventListener('click', () => {
  localStorage.removeItem('contabilcalc_tasks');
  renderTasks();
});

const mobileMenuButton = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');
mobileMenuButton.addEventListener('click', () => navLinks.classList.toggle('show'));

const savedPlan = localStorage.getItem('contabilcalc_plan');
if (savedPlan) {
  assinaturaStatus.innerHTML = `Plano selecionado: <span class="status">${savedPlan}</span> (simulação local).`;
}

renderUploads();
renderTasks();
document.getElementById('year').textContent = new Date().getFullYear();
