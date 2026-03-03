// Load tasks when page opens
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {

    let input = document.getElementById("taskInput");
    let taskText = input.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    createTaskElement(taskText);

    saveTask(taskText);

    input.value = "";
}

function createTaskElement(taskText, completed = false) {

    let li = document.createElement("li");

    if (completed) {
        li.classList.add("completed");
    }

    let span = document.createElement("span");
    span.innerText = taskText;

    span.onclick = function() {
        li.classList.toggle("completed");
        updateLocalStorage();
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.onclick = function() {
        li.remove();
        updateLocalStorage();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
}

function saveTask(taskText) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({ text: taskText, completed: false });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTaskElement(task.text, task.completed);
    });
}

function updateLocalStorage() {

    let taskElements = document.querySelectorAll("#taskList li");

    let tasks = [];

    taskElements.forEach(li => {
        tasks.push({
            text: li.querySelector("span").innerText,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}