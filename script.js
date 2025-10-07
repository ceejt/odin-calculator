const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const sum = function (arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
};

const multiply = function (a, b) {
  return a * b;
};

const power = function (base, exp) {
  return base ** exp;
};

const factorial = function (n) {
  if (n === 0) {
    return 1;
  }
  return n * factorial(n - 1);
};

const operate = function (f, num1, num2) {
  return f(num1, num2);
};

const display = function (f, num1, num2) {
  document.querySelector(".display").textContent = operate(f, num1, num2);
};

// Calculator state
let firstNum = null;
let operator = null;
let currentNum = "0";
let shouldResetDisplay = false;

// Update display with current number
const updateDisplay = function (value) {
  document.querySelector(".display").textContent = value;
};

// Handle number button clicks
const inputNumber = function (num) {
  if (shouldResetDisplay || currentNum === "0") {
    currentNum = "";
    shouldResetDisplay = false;
  }
  currentNum += num;
  updateDisplay(currentNum);
};

// Handle operator button clicks
const inputOperator = function (op) {
  if (operator && !shouldResetDisplay) {
    // Evaluate previous operation first
    calculate();
  }
  firstNum = parseFloat(currentNum);
  operator = op;
  shouldResetDisplay = true;
};

// Calculate result
const calculate = function () {
  if (operator === null || shouldResetDisplay) return;

  const num2 = parseFloat(currentNum);
  let result;

  switch (operator) {
    case "+":
      result = operate(add, firstNum, num2);
      break;
    case "—":
      result = operate(subtract, firstNum, num2);
      break;
    case "x":
      result = operate(multiply, firstNum, num2);
      break;
    case "÷":
      if (num2 === 0) {
        result = "Error";
      } else {
        result = operate((a, b) => a / b, firstNum, num2);
      }
      break;
    case "x^y":
      result = operate(power, firstNum, num2);
      break;
  }

  // Round to 10 decimal places
  if (typeof result === "number") {
    result = Math.round(result * 10000000000) / 10000000000;
  }

  currentNum = result.toString();
  updateDisplay(currentNum);
  operator = null;
  shouldResetDisplay = true;
};

// Clear calculator
const clear = function () {
  firstNum = null;
  operator = null;
  currentNum = "0";
  shouldResetDisplay = false;
  updateDisplay("0");
};

document.querySelectorAll(".number").forEach((button) => {
  button.addEventListener("click", () => inputNumber(button.textContent));
});

document.querySelectorAll(".operator").forEach((button) => {
  button.addEventListener("click", () => inputOperator(button.textContent));
});

document.querySelector(".equals").addEventListener("click", calculate);
document.querySelector(".clear").addEventListener("click", clear);

document.querySelector(".decimal").addEventListener("click", () => {
  if (!currentNum.includes(".")) {
    currentNum += ".";
    updateDisplay(currentNum);
  }
});
