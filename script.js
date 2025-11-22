const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (text === "") return;

    const li = document.createElement("li");

    const title = document.createElement("span");
    title.textContent = text;

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Hoàn thành";

    const delBtn = document.createElement("button");
    delBtn.textContent = "Xóa";

    doneBtn.addEventListener("click", () => {
        title.style.textDecoration = "line-through";
    });

    delBtn.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(title);
    li.appendChild(doneBtn);
    li.appendChild(delBtn);
    list.appendChild(li);

    input.value = "";
});