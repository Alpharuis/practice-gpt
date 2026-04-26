const API = "http://localhost:3000/tasks";

async function loadTasks() {
    const res = await fetch(API);
    const tasks = await res.json();
    renderTasks(tasks);
}

async function addTask() {
    const input = document.getElementById("taskInput");

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            text: input.value,
            completed: false
        })
    });

    input.value = "";
    loadTasks();
}

async function deleteTask(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadTasks();
}

async function toggleTask(id) {
    await fetch(`${API}/${id}`, { method: "PUT" });
    loadTasks();
}

function renderTasks(tasks) {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}" 
                  onclick="toggleTask(${index})">
                ${task.text}
            </span>
            <button onclick="deleteTask(${index})">❌</button>
        `;

        list.appendChild(li);
    });
}

loadTasks();