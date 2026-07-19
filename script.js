const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

// Append values
function appendValue(value) {

    // Prevent multiple operators together
    const operators = ["+", "-", "*", "/", "%"];

    const lastChar = expression.slice(-1);

    if (operators.includes(lastChar) && operators.includes(value)) {
        return;
    }

    expression += value;
    display.value = expression;
}

// Clear display
function clearDisplay() {
    expression = "";
    display.value = "";
}

// Delete last character
function deleteLast() {
    expression = expression.slice(0, -1);
    display.value = expression;
}

// Calculate answer
function calculate() {

    if (expression === "") return;

    try {

        let result = eval(expression);

        if (!isFinite(result)) {
            throw Error;
        }

        display.value = result;
        expression = result.toString();

    } catch {

        display.value = "Error";
        expression = "";

    }

}

// Button Events
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        if (value === "C") {

            clearDisplay();

        }

        else if (value === "DEL") {

            deleteLast();

        }

        else if (value === "=") {

            calculate();

        }

        else {

            appendValue(value);

        }

    });

});

// Keyboard Support

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if ("0123456789+-*/.%".includes(key)) {

        appendValue(key);

    }

    else if (key === "Enter") {

        event.preventDefault();
        calculate();

    }

    else if (key === "Backspace") {

        deleteLast();

    }

    else if (key === "Escape") {

        clearDisplay();

    }

});