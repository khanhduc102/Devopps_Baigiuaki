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
      '<div class="task empty">Chưa có công việc nào. Hãy thêm dữ liệu đầu tiên.</div>';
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
          <p>${task.description || "Không có mô tả"}</p>
          <small>${new Date(task.created_at).toLocaleString("vi-VN")}</small>
        </article>
      `
    )
    .join("");
}

async function loadTasks() {
  setStatus("Đang đồng bộ...");
  const response = await fetch("/api/tasks");
  if (!response.ok) {
    throw new Error("Không thể tải danh sách công việc");
  }

  const tasks = await response.json();
  renderTasks(tasks);
  setStatus("Kết nối thành công");
}

async function createTask(event) {
  event.preventDefault();
  const formData = new FormData(taskForm);
  const payload = {
    title: formData.get("title").trim(),
    description: formData.get("description").trim(),
  };

  setStatus("Đang lưu dữ liệu...");

  const response = await fetch("/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    setStatus("Lưu thất bại", true);
    return;
  }

  taskForm.reset();
  await loadTasks();
}

taskForm.addEventListener("submit", (event) => {
  createTask(event).catch(() => setStatus("Lưu thất bại", true));
});

refreshButton.addEventListener("click", () => {
  loadTasks().catch(() => setStatus("Tải dữ liệu thất bại", true));
});

loadTasks().catch(() => setStatus("Tải dữ liệu thất bại", true));

