const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

let tasks = [];

// LOAD tasks on startup
window.api.loadTasks().then(saved => {
  tasks = saved || [];
  render();
});

// ADD task
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && input.value.trim()) {
    tasks.push({ text: input.value.trim(), done: false });
    input.value = "";
    save();
  }
});

function save() {
  window.api.saveTasks(tasks);
  render();
}

function render() {
  list.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task.done ? "✅ " + task.text : "❌ " + task.text;

    li.onclick = () => {
      task.done = !task.done;
      save();
    };

    list.appendChild(li);
  });
}

// 🔔 notification every 30 minutes (REMEMBERED)
setInterval(() => {
  tasks
    .filter(t => !t.done)
    .forEach(t => {
      new Notification("Task Pending", {
        body: t.text
      });
    });
}, 2 * 60 * 1000);
