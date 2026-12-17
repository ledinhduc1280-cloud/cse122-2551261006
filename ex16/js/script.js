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
