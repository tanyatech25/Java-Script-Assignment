const stepsList = document.getElementById("stepsList");
const startBtn = document.getElementById("startBtn");


function step1() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Step 1 done"), 1000);
    });
}

function step2() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Step 2 done"), 1000);
    });
}

function step3() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Step 3 done"), 1000);
    });
}


async function executeSteps() {
    stepsList.innerHTML = ""; 
    
 
    const li1 = addListItem("Executing Step 1...");
    const li2 = addListItem("Waiting for Step 2...");
    const li3 = addListItem("Waiting for Step 3...");

    highlight(li1);
    li1.textContent = await step1();


    highlight(li2);
    li2.textContent = await step2();

    highlight(li3);
    li3.textContent = await step3();
}


function addListItem(text) {
    const li = document.createElement("li");
    li.textContent = text;
    stepsList.appendChild(li);
    return li;
}

function highlight(li) {
    [...stepsList.children].forEach(item => item.classList.remove("active"));
    li.classList.add("active");
}

startBtn.addEventListener("click", executeSteps);
