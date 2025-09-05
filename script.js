const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

addTaskBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  const taskDateTime = taskDate.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  const taskInfo = document.createElement("div");
  taskInfo.classList.add("task-info");
  taskInfo.innerHTML = `<strong>${taskText}</strong><br><small>${taskDateTime || ""}</small>`;

  const taskButtons = document.createElement("div");
  taskButtons.classList.add("task-buttons");

  // ✅ Complete button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // ✅ Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "✏";
  editBtn.addEventListener("click", () => {
    const newTask = prompt("Edit your task:", taskText);
    if (newTask) {
      taskInfo.innerHTML = `<strong>${newTask}</strong><br><small>${taskDateTime || ""}</small>`;
    }
  });

  // ✅ Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  taskButtons.appendChild(completeBtn);
  taskButtons.appendChild(editBtn);
  taskButtons.appendChild(deleteBtn);

  li.appendChild(taskInfo);
  li.appendChild(taskButtons);
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
  taskDate.value = "";
}
