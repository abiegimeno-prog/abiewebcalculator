let display = document.getElementById("display");

function press(value) {
    let current = display.innerText;

    if (current === "0" && /[0-9.]/.test(value)) {
        display.innerText = value;
        return;
    }

    if (/[\+\-\×\÷]/.test(value) && /[\+\-\×\÷]$/.test(current)) {
        return;
    }

 
    let lastNumber = current.split(/[\+\-\×\÷]/).pop();
    if (value === "." && lastNumber.includes(".")) {
        return;
    }

    display.innerText += value;
}

function clearDisplay() {
    display.innerText = "0";
}

function backspace() {
    let current = display.innerText;
    if (current.length > 1) {
        display.innerText = current.slice(0, -1);
    } else {
        display.innerText = "0";
    }
}

function calculate() {
    try {
        let expression = display.innerText
            .replace(/×/g, "*")
            .replace(/÷/g, "/");

        
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            display.innerText = "Error";
            return;
        }

        let result = Function("return " + expression)();
        display.innerText = result ?? "Error";
    } catch {
        display.innerText = "Error";
    }
}
