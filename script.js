
const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {

    button.addEventListener("click", () => {

        let value = button.innerText;

        if (value === "C") {
            expression = "";
            display.value = "";
        }

        else if (value === "=") {
            try {
                expression = expression.replaceAll("×", "*");
                expression = expression.replaceAll("÷", "/");
                expression = expression.replaceAll("−", "-");

                display.value = eval(expression);
                expression = display.value.toString();

            } catch {
                display.value = "Error";
                expression = "";
            }
        }

        else {
            expression += value;
            display.value = expression;
        }

    });

});
