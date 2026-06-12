/* ==========================================================================
   NexusCRM — app.js
   Fase 1: Estrutura Base + Dashboard Principal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderCurrentDate();
  setupSidebarNavigation();
  renderRecentContacts();
  setupThemeToggle();
  setupClientsPage();
});

/* --------------------------------------------------------------------------
   Theme (Claro / Escuro)
   -------------------------------------------------------------------------- */
const THEME_STORAGE_KEY = 'nexuscrm-theme';

function getStoredTheme() {
  return localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
}

function applyTheme(theme) {
  if (theme === 'light') {
    document.body.setAttribute('data-theme', 'light');
  } else {
    document.body.removeAttribute('data-theme');
  }

  updateThemeButtons(theme);
}

function setTheme(theme) {
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  applyTheme(theme);
}

function initTheme() {
  applyTheme(getStoredTheme());
}

function updateThemeButtons(theme) {
  const darkBtn = document.getElementById('theme-btn-dark');
  const lightBtn = document.getElementById('theme-btn-light');

  if (!darkBtn || !lightBtn) return;

  const isLight = theme === 'light';

  darkBtn.setAttribute('aria-pressed', String(!isLight));
  lightBtn.setAttribute('aria-pressed', String(isLight));
}

function setupThemeToggle() {
  const group = document.getElementById('theme-toggle-group');
  if (!group) return;

  const buttons = group.querySelectorAll('.theme-option-btn');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const theme = button.dataset.theme;
      setTheme(theme);
    });
  });
}


/* --------------------------------------------------------------------------
   Data utilities
   -------------------------------------------------------------------------- */
function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0].toUpperCase())
    .join('');
}

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  });
}

/* --------------------------------------------------------------------------
   Current date display
   -------------------------------------------------------------------------- */
function renderCurrentDate() {
  const dateEl = document.getElementById('current-date');
  if (!dateEl) return;

  const now = new Date();
  const formatted = now.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  dateEl.textContent = formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

/* --------------------------------------------------------------------------
   Sidebar navigation
   -------------------------------------------------------------------------- */
function setupSidebarNavigation() {
  const links = document.querySelectorAll('.nav-link');

  links.forEach(link => {
    link.addEventListener('click', (event) => {
      event.preventDefault();

      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const page = link.dataset.page;
      handlePageNavigation(page);
    });
  });
}

function handlePageNavigation(page) {
  // Fase 1: apenas o Dashboard está implementado.
  // As demais páginas serão construídas nas próximas fases.
  const titleEl = document.querySelector('.topbar-title h1');
  const subtitleEl = document.querySelector('.topbar-title p');

  const pageLabels = {
    dashboard: 'Dashboard',
    clientes: 'Clientes',
    perfil: 'Perfil',
    configuracoes: 'Configurações',
  };

  if (titleEl) {
    titleEl.textContent = pageLabels[page] || 'Dashboard';
  }

  if (subtitleEl) {
    if (page === 'dashboard') {
      const now = new Date();
      const formatted = now.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
      subtitleEl.innerHTML = `Visão geral da operação · <span id="current-date">${formatted.charAt(0).toUpperCase() + formatted.slice(1)}</span>`;
    } else {
      subtitleEl.textContent = 'Esta seção será construída em uma próxima fase.';
    }
  }
}

/* --------------------------------------------------------------------------
   Recent Contacts table
   -------------------------------------------------------------------------- */
const recentContacts = [
  {
    name: 'Camila Andrade',
    email: 'camila.andrade@horizonte.com',
    company: 'Horizonte Tech',
    status: 'fechado',
    value: 18500,
    lastActivity: 'Há 2 horas',
  },
  {
    name: 'Bruno Carvalho',
    email: 'bruno.carvalho@novatel.com.br',
    company: 'NovaTel',
    status: 'negociacao',
    value: 9200,
    lastActivity: 'Há 5 horas',
  },
  {
    name: 'Larissa Pires',
    email: 'larissa.pires@graomineiro.com',
    company: 'Grão Mineiro',
    status: 'novo',
    value: 4300,
    lastActivity: 'Ontem',
  },
  {
    name: 'Eduardo Lima',
    email: 'eduardo.lima@vertexcorp.com',
    company: 'Vertex Corp',
    status: 'perdido',
    value: 0,
    lastActivity: 'Há 2 dias',
  },
  {
    name: 'Patrícia Souza',
    email: 'patricia.souza@aliancabr.com',
    company: 'Aliança BR',
    status: 'fechado',
    value: 32750,
    lastActivity: 'Há 3 dias',
  },
  {
    name: 'Thiago Rocha',
    email: 'thiago.rocha@orbitsoft.com',
    company: 'OrbitSoft',
    status: 'negociacao',
    value: 12100,
    lastActivity: 'Há 4 dias',
  },
];

const statusLabels = {
  novo: 'Novo Lead',
  negociacao: 'Em Negociação',
  fechado: 'Fechado',
  perdido: 'Perdido',
};

const statusClasses = {
  novo: 'status-novo',
  negociacao: 'status-negociacao',
  fechado: 'status-fechado',
  perdido: 'status-perdido',
};

function renderRecentContacts() {
  const tbody = document.querySelector('#contacts-table tbody');
  if (!tbody) return;

  tbody.innerHTML = '';

  recentContacts.forEach(contact => {
    const row = document.createElement('tr');

    // Contact cell
    const contactCell = document.createElement('td');
    contactCell.innerHTML = `
      <div class="contact-cell">
        <div class="contact-avatar">${getInitials(contact.name)}</div>
        <div class="contact-info">
          <span class="contact-name">${contact.name}</span>
          <span class="contact-email">${contact.email}</span>
        </div>
      </div>
    `;
    row.appendChild(contactCell);

    // Company cell
    const companyCell = document.createElement('td');
    companyCell.textContent = contact.company;
    row.appendChild(companyCell);

    // Status cell
    const statusCell = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = `status-badge ${statusClasses[contact.status]}`;
    badge.textContent = statusLabels[contact.status];
    statusCell.appendChild(badge);
    row.appendChild(statusCell);

    // Value cell
    const valueCell = document.createElement('td');
    valueCell.textContent = contact.value > 0 ? formatCurrency(contact.value) : '—';
    row.appendChild(valueCell);

    // Last activity cell
    const activityCell = document.createElement('td');
    activityCell.textContent = contact.lastActivity;
    row.appendChild(activityCell);

    // Action cell
    const actionCell = document.createElement('td');
    actionCell.innerHTML = `
      <button class="row-action" type="button" aria-label="Mais opções">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>
        </svg>
      </button>
    `;
    row.appendChild(actionCell);

/* --------------------------------------------------------------------------
   Clients page (Gestão de Clientes)
   -------------------------------------------------------------------------- */
let clientsData = [
  {
    id: 'c1',
    name: 'Camila Andrade',
    company: 'Horizonte Tech',
    email: 'camila.andrade@horizonte.com',
    phone: '(41) 99876-5432',
    status: 'fechado',
    value: 18500,
    notes: '',
  },
  {
    id: 'c2',
    name: 'Bruno Carvalho',
    company: 'NovaTel',
    email: 'bruno.carvalho@novatel.com.br',
    phone: '(41) 98123-4567',
    status: 'negociacao',
    value: 9200,
    notes: '',
  },
  {
    id: 'c3',
    name: 'Larissa Pires',
    company: 'Grão Mineiro',
    email: 'larissa.pires@graomineiro.com',
    phone: '(41) 99654-3210',
    status: 'novo',
    value: 4300,
    notes: '',
  },
  {
    id: 'c4',
    name: 'Eduardo Lima',
    company: 'Vertex Corp',
    email: 'eduardo.lima@vertexcorp.com',
    phone: '(41) 97777-8888',
    status: 'perdido',
    value: 0,
    notes: '',
  },
  {
    id: 'c5',
    name: 'Patrícia Souza',
    company: 'Aliança BR',
    email: 'patricia.souza@aliancabr.com',
    phone: '(41) 99222-1111',
    status: 'fechado',
    value: 32750,
    notes: '',
  },
];

function setupClientsPage() {
  const list = document.getElementById('client-list');
  const form = document.getElementById('client-form');
  const searchInput = document.getElementById('client-search-input');

  if (!list || !form) return;

  renderClientList(clientsData);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    handleAddClient(form);
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const term = searchInput.value.trim().toLowerCase();

      if (!term) {
        renderClientList(clientsData);
        return;
      }

      const filtered = clientsData.filter(client =>
        client.name.toLowerCase().includes(term) ||
        client.company.toLowerCase().includes(term)
      );

      renderClientList(filtered);
    });
  }
}

function handleAddClient(form) {
  const formData = new FormData(form);

  const name = (formData.get('name') || '').trim();
  const email = (formData.get('email') || '').trim();

  if (!name || !email) {
    highlightInvalidFields(form);
    return;
  }

  const newClient = {
    id: `c${Date.now()}`,
    name,
    company: (formData.get('company') || '').trim() || 'Não informado',
    email,
    phone: (formData.get('phone') || '').trim() || '—',
    status: formData.get('status') || 'novo',
    value: parseFloat(formData.get('value')) || 0,
    notes: (formData.get('notes') || '').trim(),
  };

  clientsData.unshift(newClient);

  const searchInput = document.getElementById('client-search-input');
  if (searchInput) {
    searchInput.value = '';
  }

  renderClientList(clientsData);
  form.reset();
}

function highlightInvalidFields(form) {
  const requiredFields = form.querySelectorAll('[required]');

  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      field.style.borderColor = 'var(--danger)';

      field.addEventListener('input', () => {
        field.style.borderColor = '';
      }, { once: true });
    }
  });

  const firstInvalid = form.querySelector('[required]:invalid, [required][value=""]');
  if (firstInvalid) {
    firstInvalid.focus();
  }
}

function removeClient(id) {
  clientsData = clientsData.filter(client => client.id !== id);
  renderClientList(clientsData);
}

function renderClientList(clients) {
  const list = document.getElementById('client-list');
  const emptyState = document.getElementById('client-list-empty');
  const countLabel = document.getElementById('client-count-label');

  if (!list) return;

  list.innerHTML = '';

  if (countLabel) {
    const total = clientsData.length;
    countLabel.textContent = `${total} ${total === 1 ? 'cliente' : 'clientes'} na carteira`;
  }

  if (clients.length === 0) {
    if (emptyState) emptyState.hidden = false;
    return;
  }

  if (emptyState) emptyState.hidden = true;

  clients.forEach(client => {
    const item = document.createElement('li');
    item.className = 'client-item';

    const valueDisplay = client.value > 0 ? formatCurrency(client.value) : '—';

    item.innerHTML = `
      <div class="client-item-avatar">${getInitials(client.name)}</div>
      <div class="client-item-info">
        <span class="client-item-name">${client.name}</span>
        <span class="client-item-company">${client.company}</span>
      </div>
      <div class="client-item-row">
        <span class="status-badge ${statusClasses[client.status]}">${statusLabels[client.status]}</span>
        <div class="client-item-meta">
          <span class="client-item-value">${valueDisplay}</span>
        </div>
        <button class="client-item-remove" type="button" aria-label="Remover ${client.name}" data-id="${client.id}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </button>
      </div>
    `;

    const removeBtn = item.querySelector('.client-item-remove');
    removeBtn.addEventListener('click', () => removeClient(client.id));

    list.appendChild(item);
  });
}

