const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

const FILE = "tasks.json";

// Отримати всі задачі
app.get("/tasks", (req, res) => {
    const data = fs.readFileSync(FILE);
    res.json(JSON.parse(data));
});

// Додати задачу
app.post("/tasks", (req, res) => {
    const tasks = JSON.parse(fs.readFileSync(FILE));
    tasks.push(req.body);
    fs.writeFileSync(FILE, JSON.stringify(tasks));
    res.sendStatus(200);
});

// Видалити
app.delete("/tasks/:id", (req, res) => {
    let tasks = JSON.parse(fs.readFileSync(FILE));
    tasks.splice(req.params.id, 1);
    fs.writeFileSync(FILE, JSON.stringify(tasks));
    res.sendStatus(200);
});

// Оновити (toggle)
app.put("/tasks/:id", (req, res) => {
    let tasks = JSON.parse(fs.readFileSync(FILE));
    tasks[req.params.id].completed = !tasks[req.params.id].completed;
    fs.writeFileSync(FILE, JSON.stringify(tasks));
    res.sendStatus(200);
});

app.lgit remote add origin https://github.com/Alpharuis/practice-gpt.gitisten(3000, () => console.log("Server running on http://localhost:3000"));