// Maximum character limit
const MAX = 100;

// DOM elements
const textarea = document.getElementById("textBox");
const counter = document.getElementById("counter");
const progress = document.querySelector(".progress");
const clearBtn = document.getElementById("clearBtn");


// --- Main Typing Event ---
textarea.addEventListener("input", () => {
    let text = textarea.value;

    // Stop typing after limit
    if (text.length > MAX) {
        textarea.value = text.substring(0, MAX);
    }

    let used = textarea.value.length;
    let left = MAX - used;

    // Update counter text
    counter.textContent = `${left} characters left`;

    // Update progress width
    let percent = (used / MAX) * 100;
    progress.style.width = percent + "%";

    // Color change logic
    progress.classList.remove("green", "orange", "red");

    if (percent <= 60) {
        progress.classList.add("green");
    } 
    else if (percent > 60 && percent < 90) {
        progress.classList.add("orange");
    } 
    else {
        progress.classList.add("red");
    }
});


// --- Clear Button ---
clearBtn.addEventListener("click", () => {
    textarea.value = "";
    counter.textContent = `${MAX} characters left`;
    progress.style.width = "0%";
    progress.classList.remove("green", "orange", "red");
});
