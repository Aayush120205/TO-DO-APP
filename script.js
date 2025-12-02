let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks to local storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add new task
function addTask() {
  let taskText = document.getElementById("taskInput").value;
  let category = document.getElementById("categoryInput").value;
  let priority = document.getElementById("priorityInput").value;

  if (taskText.trim() === "") return alert("Enter a task!");

  let newTask = {
    id: Date.now(),
    text: taskText,
    category: category,
    priority: priority,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  document.getElementById("taskInput").value = "";
}

// Mark as complete
function toggleComplete(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

// Edit task
function editTask(id) {
  let newText = prompt("Edit your task:");

  if (newText === null || newText.trim() === "") return;

  tasks = tasks.map(task =>
    task.id === id ? { ...task, text: newText } : task
  );

  saveTasks();
  renderTasks();
}

// Render tasks
function renderTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let filterCategory = document.getElementById("filterCategory").value;
  let filterPriority = document.getElementById("filterPriority").value;

  let filtered = tasks.filter(task =>
    (filterCategory === "All" || task.category === filterCategory) &&
    (filterPriority === "All" || task.priority === filterPriority)
  );

  filtered.forEach(task => {
    let li = document.createElement("li");
    li.className = `task-item priority-${task.priority.toLowerCase()}`;

    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}" 
            onclick="toggleComplete(${task.id})">
        ${task.text} 
        <small>(${task.category}, ${task.priority})</small>
      </span>

      <div class="task-actions">
        <button onclick="editTask(${task.id})">✏️</button>
        <button onclick="deleteTask(${task.id})">🗑️</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// Initial render
renderTasks();
