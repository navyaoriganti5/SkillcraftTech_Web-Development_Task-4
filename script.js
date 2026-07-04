const taskInput = document.getElementById("taskInput");
const taskDateTime = document.getElementById("taskDateTime");
const priorityInput = document.getElementById("priority");
const categoryInput = document.getElementById("category");
const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

showGreeting();
renderTasks();

/* Greeting */

function showGreeting() {

    const hour = new Date().getHours();
    const greeting = document.getElementById("greeting");

    if (hour < 12) {
        greeting.textContent = "☀️ Good Morning!";
    }
    else if (hour < 18) {
        greeting.textContent = "🌤 Good Afternoon!";
    }
    else {
        greeting.textContent = "🌙 Good Evening!";
    }
}

/* Add Task */

addTaskBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();
    const dateTime = taskDateTime.value;
    const priority = priorityInput.value;
    const category = categoryInput.value;

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const task = {
        id: Date.now(),
        text,
        dateTime,
        priority,
        category,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskDateTime.value = "";
});

/* Render Tasks */

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        const overdue =
            task.dateTime &&
            new Date(task.dateTime) < new Date() &&
            !task.completed;

        li.className = `task-item
            ${task.completed ? "completed" : ""}
            ${overdue ? "overdue" : ""}`;

        const priorityClass =
            task.priority === "High"
                ? "priority-high"
                : task.priority === "Medium"
                ? "priority-medium"
                : "priority-low";

        li.innerHTML = `
            <div class="task-info">

                <div class="task-title">
                    ${task.text}
                </div>

                <div class="task-date">
                    📅 ${task.dateTime || "No Date"}
                </div>

                <div class="${priorityClass}">
                    ${task.priority} Priority
                </div>

                <div class="category">
                    ${task.category}
                </div>

                ${overdue
                    ? '<div style="color:#ef4444;margin-top:5px;">⚠ Overdue Task</div>'
                    : ''
                }

            </div>

            <div class="task-actions">

                <button class="complete-btn"
                    onclick="toggleComplete(${task.id})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="edit-btn"
                    onclick="editTask(${task.id})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteTask(${task.id})">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

    updateStats();
}

/* Complete */

function toggleComplete(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

/* Edit */

function editTask(id) {

    const task = tasks.find(t => t.id === id);

    const updatedText = prompt(
        "Edit Task",
        task.text
    );

    if (
        updatedText !== null &&
        updatedText.trim() !== ""
    ) {
        task.text = updatedText.trim();

        saveTasks();
        renderTasks();
    }
}

/* Delete */

function deleteTask(id) {

    if (
        confirm("Delete this task?")
    ) {

        tasks = tasks.filter(
            task => task.id !== id
        );

        saveTasks();
        renderTasks();
    }
}

/* Search */



/* Filters */

document
.querySelectorAll(".filter-btn")
.forEach(btn => {

    btn.addEventListener("click", () => {

        currentFilter =
            btn.dataset.filter;

        renderTasks();
    });
});

/* Stats & Progress */

function updateStats() {

    const completed =
        tasks.filter(
            task => task.completed
        ).length;

    const total = tasks.length;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent =
        total - completed;

    const progress =
        total === 0
            ? 0
            : Math.round(
                (completed / total) * 100
              );

    progressFill.style.width =
        progress + "%";

    progressText.textContent =
        progress + "% Completed";
}

/* Local Storage */

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}