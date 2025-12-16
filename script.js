let memory = 0;

// Basic functions
function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function deleteLast() {
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

// Calculate + History add
function calculate() {
    try {
        let expression = document.getElementById("display").value;
        if (!expression) return;

        let result = eval(expression);
        document.getElementById("display").value = result;

        // Add to history
        let historyBox = document.getElementById("historyBox");
        historyBox.innerHTML += `<div>${expression} = ${result}</div>`;
        historyBox.scrollTop = historyBox.scrollHeight;

    } catch {
        document.getElementById("display").value = "Error";
    }
}


/* THEME TOGGLE + ANIMATION */
document.body.classList.add("dark");

document.getElementById("themeToggle").onclick = function () {
    if (document.body.classList.contains("dark")) {
        document.body.classList.remove("dark");
        document.body.classList.add("light");
        this.textContent = "☀️";
    } else {
        document.body.classList.remove("light");
        document.body.classList.add("dark");
        this.textContent = "🌙";
    }
};

/* HISTORY SLIDE-IN TOGGLE */
const historyPanel = document.getElementById("historyPanel");
document.getElementById("historyToggle").onclick = function () {
    historyPanel.classList.toggle("open");
};

