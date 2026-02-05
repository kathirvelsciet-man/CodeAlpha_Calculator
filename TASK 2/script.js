function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    try {
        document.getElementById("display").value =
            eval(document.getElementById("display").value);
    } catch {
        alert("Invalid Expression");
    }
}

/* Keyboard Support (Bonus) */
document.addEventListener("keydown", function (event) {
    if ((event.key >= 0 && event.key <= 9) || "+-*/.".includes(event.key)) {
        appendValue(event.key);
    } else if (event.key === "Enter") {
        calculate();
    } else if (event.key === "Backspace") {
        let value = document.getElementById("display").value;
        document.getElementById("display").value = value.slice(0, -1);
    } else if (event.key === "Escape") {
        clearDisplay();
    }
});
