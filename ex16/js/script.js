const DEFAULT_TASKS = [
  { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, title: "Làm bài tập CSS Grid", done: false },
  { id: 3, title: "Quay video OBS nộp bài", done: false }
];

const createTaskElement = (task) => {
  const item = document.createElement("li");
  item.className = task.done ? "todo-item done" : "todo-item";
  item.dataset.id = String(task.id);

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "todo-toggle";
  toggleBtn.setAttribute("aria-pressed", String(task.done));

  const checkBox = document.createElement("span");
  checkBox.className = "todo-check";
  checkBox.setAttribute("aria-hidden", "true");

  const titleSpan = document.createElement("span");
  titleSpan.className = "todo-title";
  titleSpan.textContent = task.title;

  toggleBtn.append(checkBox, titleSpan);

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Xoá";
  deleteBtn.setAttribute("aria-label", `Xoá ${task.title}`);

  item.append(toggleBtn, deleteBtn);
  return item;
};

const countRemainingTasks = (tasks) =>
  tasks.reduce((count, task) => count + (task.done ? 0 : 1), 0);

const renderTodoApp = (tasks, listEl, statsEl) => {
  const items = tasks.map(createTaskElement);
  listEl.replaceChildren(...items);
  const remaining = countRemainingTasks(tasks);
  statsEl.textContent = `Còn ${remaining} việc chưa hoàn thành`;
};

const STORAGE_KEY = "cse122_ex16_tasks";

const loadTasks = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_TASKS.map((task) => ({ ...task }));
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_TASKS.map((task) => ({ ...task }));
  } catch {
    return DEFAULT_TASKS.map((task) => ({ ...task }));
  }
};

const saveTasks = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const formEl = document.getElementById("todo-form");
  const inputEl = document.getElementById("todo-input");
  const listEl = document.getElementById("todo-list");
  const statsEl = document.getElementById("todo-stats");

  if (!formEl || !inputEl || !listEl || !statsEl) {
    return;
  }

  let tasks = loadTasks();
  renderTodoApp(tasks, listEl, statsEl);

  const syncAndRender = (nextTasks) => {
    tasks = nextTasks;
    saveTasks(tasks);
    renderTodoApp(tasks, listEl, statsEl);
  };

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = inputEl.value.trim();
    if (!title) {
      inputEl.focus();
      return;
    }

    const nextId = tasks.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;
    syncAndRender([...tasks, { id: nextId, title, done: false }]);
    inputEl.value = "";
    inputEl.focus();
  });

  listEl.addEventListener("click", (event) => {
    const itemEl = event.target.closest(".todo-item");
    if (!itemEl) {
      return;
    }

    const taskId = Number(itemEl.dataset.id);
    if (event.target.closest(".delete-btn")) {
      syncAndRender(tasks.filter((task) => task.id !== taskId));
      return;
    }

    syncAndRender(
      tasks.map((task) => (task.id === taskId ? { ...task, done: !task.done } : task))
    );
  });
});
