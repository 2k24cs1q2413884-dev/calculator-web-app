const display = document.getElementById("display");

let expression = "";
function handleInput(value) {

    if (value === "C" || value === "AC") {
        expression = "";
        display.value = "";
    }

    else if (value === "DEL") {
        expression = expression.slice(0, -1);
        display.value = expression;
    }

    else {
        expression += value;
        display.value = expression;
    }
}
console.log("Keyboard event listener loaded");
document.addEventListener("keydown", event => {
    console.log("Key pressed:", event.key);
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        event.preventDefault();
        handleInput(key);
    }
    else if (["+", "-", "*", "/", "%", "."].includes(key)) {
        event.preventDefault();

        let symbol = key;

        if (key === "*") symbol = "×";
        if (key === "/") symbol = "÷";
        if (key === "-") symbol = "−";

        handleInput(symbol);
    }
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }
    else if (key === "Backspace") {
        event.preventDefault();
        deleteLast();
    }
    else if (key === "Escape") {
        event.preventDefault();
        clearDisplay();
    }
});


function calculate() {
    try {
        if (expression === "") return;

        let result = expression
            .replaceAll("×", "*")
            .replaceAll("÷", "/")
            .replaceAll("−", "-");

        if (!/^[0-9+\-*/%.() ]+$/.test(result)) {
            throw new Error("Invalid expression");
        }

        let answer = Function(
            '"use strict"; return (' + result + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid result");
        }

        expression = String(answer);
        display.value = expression;

    } catch {
        display.value = "Error";
        expression = "";
    }
}