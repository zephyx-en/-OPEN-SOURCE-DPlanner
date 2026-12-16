const storageKey = 'my-planner-tasks';
const monthTitle = document.getElementById('monthTitle');
const calendarGrid = document.getElementById('calendarGrid');
const selectedDateTitle = document.getElementById('selectedDateTitle');
const agendaSummary = document.getElementById('agendaSummary');
const agendaTasks = document.getElementById('agendaTasks');
const agendaEmpty = document.getElementById('agendaEmpty');
const agendaPlannerLink = document.getElementById('agendaPlannerLink');
const today = new Date();
today.setHours(0, 0, 0, 0);

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) || dateKey(date) !== value ? null : date;
}

function loadPlans() {
  try {
    const plans = JSON.parse(localStorage.getItem(storageKey)) || {};
    return plans && typeof plans === 'object' ? plans : {};
  } catch (error) {
    return {};
  }
}

let plans = loadPlans();
const requestedDate = parseDate(new URLSearchParams(window.location.search).get('date'));
let selectedDate = requestedDate || new Date(today);
let visibleMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);

function renderAgenda() {
  const key = dateKey(selectedDate);
  const tasks = Array.isArray(plans[key]) ? plans[key] : [];
  selectedDateTitle.textContent = selectedDate.toLocaleDateString(undefined, {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  });
  agendaSummary.textContent = tasks.length
    ? `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'} planned`
    : 'A little room to make a plan.';
  agendaPlannerLink.href = `planner.html?date=${encodeURIComponent(key)}`;
  agendaTasks.replaceChildren();

  tasks.forEach((task) => {
    const item = document.createElement('li');
    item.className = `agenda-task${task.done ? ' is-complete' : ''}`;
    const marker = document.createElement('span');
    marker.className = 'agenda-task-marker';
    marker.setAttribute('aria-hidden', 'true');
    marker.textContent = task.done ? '✓' : '•';
    const text = document.createElement('span');
    text.textContent = task.text;
    item.append(marker, text);
    agendaTasks.append(item);
  });
  agendaEmpty.hidden = tasks.length > 0;
}

function renderCalendar() {
  monthTitle.textContent = visibleMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  calendarGrid.replaceChildren();

  const firstOfMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
  const mondayOffset = (firstOfMonth.getDay() + 6) % 7;
  const gridStart = new Date(firstOfMonth);
  gridStart.setDate(firstOfMonth.getDate() - mondayOffset);

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    const key = dateKey(date);
    const tasks = Array.isArray(plans[key]) ? plans[key] : [];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'calendar-day';
    button.setAttribute('role', 'gridcell');
    button.setAttribute('aria-label', `${date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}${tasks.length ? `, ${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'}` : ''}`);
    if (date.getMonth() !== visibleMonth.getMonth()) button.classList.add('outside-month');
    if (key === dateKey(today)) button.classList.add('is-today');
    if (key === dateKey(selectedDate)) button.classList.add('is-selected');

    const number = document.createElement('span');
    number.className = 'calendar-day-number';
    number.textContent = String(date.getDate());
    button.append(number);
    if (tasks.length) {
      const dot = document.createElement('span');
      dot.className = 'calendar-task-dot';
      dot.setAttribute('aria-hidden', 'true');
      button.append(dot);
    }
    button.addEventListener('click', () => {
      selectedDate = date;
      renderCalendar();
      renderAgenda();
    });
    calendarGrid.append(button);
  }
}

document.getElementById('previousMonth').addEventListener('click', () => {
  visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
  renderCalendar();
});
document.getElementById('nextMonth').addEventListener('click', () => {
  visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
  renderCalendar();
});
document.getElementById('goToToday').addEventListener('click', () => {
  selectedDate = new Date(today);
  visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  renderCalendar();
  renderAgenda();
});
window.addEventListener('storage', (event) => {
  if (event.key === storageKey) {
    plans = loadPlans();
    renderCalendar();
    renderAgenda();
  }
});

renderCalendar();
renderAgenda();
