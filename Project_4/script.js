function calculate(operator) {
  const first = document.getElementById("num1").value;
  const second = document.getElementById("num2").value;
  const output = document.getElementById("result");

  if (first === "" || second === "") {
    output.textContent = "Please enter both numbers.";
    return;
  }

  const a = Number(first);
  const b = Number(second);
  let answer;

  if (operator === "+") {
    answer = a + b;
  } else if (operator === "-") {
    answer = a - b;
  } else if (operator === "*") {
    answer = a * b;
  } else {
    if (b === 0) {
      output.textContent = "Cannot divide by zero.";
      return;
    }
    answer = a / b;
  }

  output.textContent = "Result: " + answer;
}
