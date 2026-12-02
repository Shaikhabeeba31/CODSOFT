let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskPriority = document.getElementById("taskPriority");
const taskDate = document.getElementById("taskDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let editId = null;

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const taskDiv = document.createElement("div");

        taskDiv.className = task.completed
            ? "task-item completed"
            : "task-item";

        taskDiv.innerHTML = `
            <h3>${escapeHTML(task.title)}</h3>
            <p>${escapeHTML(task.description || "No description")}</p>

            <div class="task-meta">
                Priority: ${task.priority} |
                Due Date: ${task.date || "Not set"}
            </div>

            <div class="task-actions">
                <button class="complete-btn"
                    data-action="toggle" data-id="${task.id}">
                    ${task.completed ? "Mark Active" : "Complete"}
                </button>

                <button class="edit-btn"
                    data-action="edit" data-id="${task.id}">
                    Edit
                </button>

                <button class="delete-btn"
                    data-action="delete" data-id="${task.id}">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(taskDiv);
    });

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty-message">No tasks yet. Add your first task!</p>';
    }

    updateSummary();
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function updateSummary() {
    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.completed).length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => !task.completed).length;
}

addTaskBtn.addEventListener("click", function () {
    const title = taskTitle.value.trim();

    if (title === "") {
        alert("Please enter a task title!");
        return;
    }

    if (editId !== null) {
        const task = tasks.find(t => t.id === editId);

        task.title = title;
        task.description = taskDescription.value.trim();
        task.priority = taskPriority.value;
        task.date = taskDate.value;

        editId = null;
        addTaskBtn.textContent = "+ Add New Task";

    } else {
        const newTask = {
            id: Date.now(),
            title: title,
            description: taskDescription.value.trim(),
            priority: taskPriority.value,
            date: taskDate.value,
            completed: false
        };

        tasks.push(newTask);
    }

    saveTasks();
    displayTasks();

    taskTitle.value = "";
    taskDescription.value = "";
    taskPriority.value = "Low";
    taskDate.value = "";
});

taskList.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const task = tasks.find(t => t.id === id);

    if (!task) return;

    if (action === "delete") {
        if (confirm("Are you sure you want to delete this task?")) {
            tasks = tasks.filter(t => t.id !== id);
        }
    }

    if (action === "toggle") {
        task.completed = !task.completed;
    }

    if (action === "edit") {
        taskTitle.value = task.title;
        taskDescription.value = task.description;
        taskPriority.value = task.priority;
        taskDate.value = task.date;

        editId = id;
        addTaskBtn.textContent = "Update Task";

        taskTitle.focus();
    }

    saveTasks();
    displayTasks();
});

displayTasks();