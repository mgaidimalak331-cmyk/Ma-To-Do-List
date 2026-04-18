let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.textContent = task.text;
        if (task.completed) {
            li.classList.add("completed");
        }

        // Toggle terminé
        li.onclick = () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
        };

        // Bouton supprimer
        let btn = document.createElement("button");
        btn.textContent = "X";
        btn.classList.add("delete-btn");
        btn.onclick = (e) => {
            e.stopPropagation();
            tasks.splice(index, 1);
            saveTasks();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}

function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (text === "") {
        alert("Veuillez entrer une tâche !");
        return;
    }

    tasks.push({ text: text, completed: false });
    input.value = "";
    saveTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

// Charger les tâches au démarrage
renderTasks();