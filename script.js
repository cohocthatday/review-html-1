function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();
    if (text === "") return;

    let li = document.createElement("li");
    li.innerHTML = `
        <span class="title">${text}</span>
        <button onclick="doneTask(this)">Hoàn thành</button>
        <button onclick="deleteTask(this)">Xóa</button>
    `;
    document.getElementById("taskList").appendChild(li);

    input.value = "";
}

function doneTask(btn) {
    let span = btn.parentElement.querySelector(".title");
    span.style.textDecoration = "line-through";
}

function deleteTask(btn) {
    btn.parentElement.remove();
}