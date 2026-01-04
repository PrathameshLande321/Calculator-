const input = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
  button.addEventListener("click", (e) => {
    const value = e.target.innerHTML;

    if (value === "=") {
      expression = eval(expression);
    } 
    else if (value === "AC") {
      expression = "";
    } 
    else if (value === "DEL") {
      expression = expression.slice(0, -1);
    } 
    else {
      expression += value;
    }

    input.value = expression;
  });
});
