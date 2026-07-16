const addButton = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addButton.addEventListener("click", function () {

    if (taskInput.value.trim() !== "") {

        const li = document.createElement("li");

        li.textContent = taskInput.value;

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {
            li.remove();
        });

        li.appendChild(deleteBtn);

        taskList.appendChild(li);

        taskInput.value = "";
    }

});