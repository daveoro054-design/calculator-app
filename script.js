const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";
let operator = "";
let firstValue = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (!isNaN(value) || value === ".") {
            currentInput += value;
            display.textContent = currentInput;
        }

        else if (value === "C") {
            currentInput = "";
            firstValue = "";
            operator = "";
            display.textContent = "0";
        }

        else if (value === "=") {
            if (firstValue && operator && currentInput) {
                const result = calculate(
                    parseFloat(firstValue),
                    parseFloat(currentInput),
                    operator
                );
                display.textContent = result;
                currentInput = result.toString();
                operator = "";
                firstValue = "";
            }
        }

        else {
            if (currentInput) {
                firstValue = currentInput;
                operator = value;
                currentInput = "";
            }
        }
    });
});

function calculate(a, b, op) {
    switch (op) {
        case "+": return a + b;
        case "−": return a - b;
        case "×": return a * b;
        case "÷": return b !== 0 ? a / b : "Error";
        default: return 0;
    }
}   