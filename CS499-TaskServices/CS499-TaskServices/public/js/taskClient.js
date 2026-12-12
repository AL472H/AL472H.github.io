const API_BASE = '/api/tasks';
const AUTH_BASE = '/api';

// Task UI Elements
const form = document.getElementById('task-form');
const heading = document.getElementById('form-heading');
const idInput = document.getElementById('taskID');
const nameInput = document.getElementById('taskName');
const descInput = document.getElementById('taskDescription');
const saveBtn = document.getElementById('save-btn');
const cancelBtn = document.getElementById('cancel-btn');
const tbody = document.getElementById('tasks-tbody');
const banner = document.getElementById('status-banner');
const searchInput = document.getElementById('search-id');

// Auth UI Elements
const authForm = document.getElementById('auth-form');
const authUsernameInput = document.getElementById('auth-username');
const authPasswordInput = document.getElementById('auth-password');
const registerBtn = document.getElementById('register-btn');
const logoutBtn = document.getElementById('logout-btn');
const loggedInControls = document.getElementById('logged-in-controls');
const authStatus = document.getElementById('auth-status');

let editMode = false;

function showBanner(msg, type = 'ok') {
  banner.textContent = msg;
  banner.className = 'banner ' + type;
  setTimeout(() => {
    banner.className = 'banner hidden';
  }, 3500);
}

function getAuthHeaders(includeJson = true) {
  const headers = {};
  if (includeJson) {
    headers['Content-Type'] = 'application/json';
  }
  const token = localStorage.getItem('cs499_jwt');
  if (token) {
    headers['Authorization'] = 'Bearer ' + token;
  }
  return headers;
}

function updateAuthUI() {
  const token = localStorage.getItem('cs499_jwt');
  const savedUser = localStorage.getItem('cs499_user');

  if (token && savedUser) {
    authStatus.textContent = 'Logged in as ' + savedUser + ' (Authenticated)';
    authForm.classList.add('hidden');
    loggedInControls.classList.remove('hidden');
  } else {
    authStatus.textContent = 'Not logged in (Read-only mode)';
    authForm.classList.remove('hidden');
    loggedInControls.classList.add('hidden');
  }
}

async function handleAuth(endpoint) {
  const username = authUsernameInput.value.trim();
  const password = authPasswordInput.value;

  if (!username || password.length < 8) {
    showBanner('Please enter a username and a password of at least 8 characters.', 'err');
    return;
  }

  const res = await fetch(AUTH_BASE + '/' + endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();

  if (!res.ok) {
    showBanner(data.message || 'Authentication failed.', 'err');
    return;
  }

  localStorage.setItem('cs499_jwt', data.token);
  localStorage.setItem('cs499_user', username);
  authForm.reset();
  updateAuthUI();
  showBanner(endpoint === 'register' ? 'Account created and logged in!' : 'Logged in successfully!');
}

authForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  await handleAuth('login');
});

registerBtn.addEventListener('click', async () => {
  await handleAuth('register');
});

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('cs499_jwt');
  localStorage.removeItem('cs499_user');
  exitEditMode();
  updateAuthUI();
  showBanner('Logged out.');
});

async function loadTasks() {
  const res = await fetch(API_BASE);
  const data = await res.json();
  renderTable(data);
}

function renderTable(tasks) {
  if (!tasks.length) {
    tbody.innerHTML = '<tr><td colspan="4" class="empty">No tasks found.</td></tr>';
    return;
  }
  tbody.innerHTML = tasks
    .map((t) => {
      const safeId = escapeHTML(t.taskID);
      const safeName = escapeHTML(t.taskName);
      const safeDesc = escapeHTML(t.taskDescription);
      return (
        '<tr>' +
        '<td><strong>' + safeId + '</strong></td>' +
        '<td>' + safeName + '</td>' +
        '<td>' + safeDesc + '</td>' +
        '<td>' +
        '<button class="btn edit" onclick="beginEdit(\'' + safeId + '\', \'' + safeName + '\', \'' + safeDesc + '\')">Edit</button>' +
        '<button class="btn delete" onclick="removeTask(\'' + safeId + '\')">Delete</button>' +
        '</td>' +
        '</tr>'
      );
    })
    .join('');
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    taskID: idInput.value,
    taskName: nameInput.value,
    taskDescription: descInput.value,
  };

  const url = editMode ? API_BASE + '/' + encodeURIComponent(payload.taskID) : API_BASE;
  const method = editMode ? 'PUT' : 'POST';

  const res = await fetch(url, {
    method,
    headers: getAuthHeaders(true),
    body: JSON.stringify(payload),
  });
  const result = await res.json();

  if (!res.ok) {
    showBanner(result.message || 'Error processing request', 'err');
    return;
  }

  showBanner(editMode ? 'Task updated!' : 'Task created!');
  exitEditMode();
  loadTasks();
});

window.beginEdit = (id, name, desc) => {
  editMode = true;
  heading.textContent = 'Update Task (' + id + ')';
  idInput.value = id;
  idInput.disabled = true;
  nameInput.value = name;
  descInput.value = desc;
  saveBtn.textContent = 'Update Task';
  cancelBtn.classList.remove('hidden');
};

window.removeTask = async (id) => {
  const res = await fetch(API_BASE + '/' + encodeURIComponent(id), {
    method: 'DELETE',
    headers: getAuthHeaders(false),
  });
  const result = await res.json();
  if (!res.ok) {
    showBanner(result.message, 'err');
    return;
  }
  showBanner('Task deleted.');
  loadTasks();
};

function exitEditMode() {
  editMode = false;
  form.reset();
  idInput.disabled = false;
  heading.textContent = 'Add New Task';
  saveBtn.textContent = 'Create Task';
  cancelBtn.classList.add('hidden');
}

cancelBtn.addEventListener('click', exitEditMode);

searchInput.addEventListener('input', async (e) => {
  const query = e.target.value.trim();
  if (!query) return loadTasks();
  const res = await fetch(API_BASE + '/' + encodeURIComponent(query));
  if (res.ok) {
    const task = await res.json();
    renderTable([task]);
  } else {
    renderTable([]);
  }
});

updateAuthUI();
loadTasks();



