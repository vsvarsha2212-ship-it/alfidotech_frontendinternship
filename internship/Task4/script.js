const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Task
addBtn.addEventListener("click", addTask);

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") return;

    // Create list item
    const li = document.createElement("li");
    li.classList.add("task-item");
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">✕</button>
    `;

    taskList.appendChild(li);
    taskInput.value = "";

    // Delete task
    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
    });
}

// Add with Enter key
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") addTask();
});
