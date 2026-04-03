const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");
const refreshButton = document.getElementById("refresh-button");
const statusBadge = document.getElementById("status-badge");

function setStatus(text, isError = false) {
  statusBadge.textContent = text;
  statusBadge.classList.toggle("error", isError);
}

function renderTasks(tasks) {
  if (!tasks.length) {
    taskList.innerHTML =
      '<div class="task empty">Chua co cong viec nao. Hay them du lieu dau tien.</div>';
    return;
  }

  taskList.innerHTML = tasks
    .map(
      (task) => `
        <article class="task">
          <div class="task-header">
            <h3>${task.title}</h3>
            <span>#${task.id}</span>
          </div>
          <p>${task.description || "Khong co mo ta"}</p>
          <small>${new Date(task.created_at).toLocaleString("vi-VN")}</small>
        </article>
      `
    )
    .join("");
}

async function loadTasks() {
  setStatus("Dang dong bo...");
  const response = await fetch("/api/tasks");
  if (!response.ok) {
    throw new Error("Cannot load tasks");
  }

  const tasks = await response.json();
  renderTasks(tasks);
  setStatus("Ket noi thanh cong");
}

async function createTask(event) {
  event.preventDefault();
  const formData = new FormData(taskForm);
  const payload = {
    title: formData.get("title").trim(),
    description: formData.get("description").trim(),
  };

  setStatus("Dang luu du lieu...");

  const response = await fetch("/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    setStatus("Luu that bai", true);
    return;
  }

  taskForm.reset();
  await loadTasks();
}

taskForm.addEventListener("submit", (event) => {
  createTask(event).catch(() => setStatus("Luu that bai", true));
});

refreshButton.addEventListener("click", () => {
  loadTasks().catch(() => setStatus("Tai du lieu that bai", true));
});

loadTasks().catch(() => setStatus("Tai du lieu that bai", true));

