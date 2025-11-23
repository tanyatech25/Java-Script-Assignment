let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("taskList");

addBtn.onclick = () => {
    let text = input.value.trim();
    if (text === "") return;

    let li = document.createElement("li");

    
    let check = document.createElement("i");
    check.className = "fa-solid fa-circle-check checkIcon";
    check.onclick = () => {
    span.classList.toggle("completed");
};


   
    let span = document.createElement("span");
    span.textContent = text;

   
    let priorityBox = document.createElement("div");
    priorityBox.className = "priorityBox";

    let low = document.createElement("div");
    low.className = "dot low";
    low.onclick = () => li.style.borderLeft = "6px solid #f5e663";

    let med = document.createElement("div");
    med.className = "dot medium";
    med.onclick = () => li.style.borderLeft = "6px solid #ffb36b";

    let high = document.createElement("div");
    high.className = "dot high";
    high.onclick = () => li.style.borderLeft = "6px solid #ff6b6b";

    priorityBox.append(low, med, high);

    let del = document.createElement("i");
    del.className = "fa-solid fa-trash deleteIcon";
    del.onclick = () => li.remove();

   
    li.append(check, span, priorityBox, del);

    list.appendChild(li);
    input.value = "";
};
