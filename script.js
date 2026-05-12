const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";
    
    const counter = document.getElementById("taskCounter");

if (tasks.length === 1) {
    counter.textContent = "1 Task";
} else {
    counter.textContent = tasks.length + " Tasks";
}

if (tasks.length === 0) {
    taskList.innerHTML = 
    `
        <p class="empty">
            Keine Aufgaben vorhanden Yay!
        </p>
        `;

        return;
    }

  


    tasks.forEach((task, index) => {

        const li = document.createElement("li");

          const priorityBadge = 
    document.createElement("div");

    priorityBadge.textContent = 
    task.priority.toUpperCase();

    priorityBadge.classList.add(
        "priority",
        task.priority
    );

        const span = document.createElement("span");
        span.contentEditable = true;
        span.textContent = task.text;
        span.addEventListener("input", () => {
            tasks[index].text = span.textContent;

            saveTasks();
        });

        if (task.completed) {
            span.classList.add("completed");
        }

        span.addEventListener("click", () => {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();
            renderTasks();
        });

        const deleteButton = document.createElement("button");

        deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';

        deleteButton.addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks();
            renderTasks();
        });

        li.appendChild(span);
        li.appendChild(priorityBadge);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}

function addTask() {

    const input = document.getElementById("taskInput");
    const priority = 
    document.getElementById("prioritySelect").value;

    const text = input.value.trim();

    if (text === "") {
        return;
    }

    tasks.push({
        text: text,
        completed: false,
        priority: priority
    });

    saveTasks();
    renderTasks();

    input.value = "";
}

document
.getElementById("taskInput")
.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

renderTasks();