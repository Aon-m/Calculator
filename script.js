const calculatorInput = document.querySelector(".calculator__input");
const calculatorOutput = document.querySelector(".calculator__output");

const clearButton = document.querySelector("#clear");
const allClearButton = document.querySelector("#all-clear");
const deleteButton = document.querySelector("#delete");
const addButton = document.querySelector("#add");

const sevenButton = document.querySelector("#seven");
const eightButton = document.querySelector("#eight");
const nineButton = document.querySelector("#nine");
const divideButton = document.querySelector("#divide");

const fourButton = document.querySelector("#four");
const fiveButton = document.querySelector("#five");
const sixButton = document.querySelector("#six");
const multiplyButton = document.querySelector("#multiply");

const oneButton = document.querySelector("#one");
const twoButton = document.querySelector("#two");
const threeButton = document.querySelector("#three");
const subtractButton = document.querySelector("#subtract");

const zeroButton = document.querySelector("#zero");
const decimalButton = document.querySelector("#decimal");
const equalButton = document.querySelector("#equal");

zeroButton.addEventListener("click", () => modifyInput("0"));
oneButton.addEventListener("click", () => modifyInput("1"));
twoButton.addEventListener("click", () => modifyInput("2"));
threeButton.addEventListener("click", () => modifyInput("3"));
fourButton.addEventListener("click", () => modifyInput("4"));
fiveButton.addEventListener("click", () => modifyInput("5"));
sixButton.addEventListener("click", () => modifyInput("6"));
sevenButton.addEventListener("click", () => modifyInput("7"));
eightButton.addEventListener("click", () => modifyInput("8"));
nineButton.addEventListener("click", () => modifyInput("9"));
decimalButton.addEventListener("click", () => modifyInput("."));

addButton.addEventListener("click", () => modifyInput("+"));
subtractButton.addEventListener("click", () => modifyInput("-"));
multiplyButton.addEventListener("click", () => modifyInput("*"));
divideButton.addEventListener("click", () => modifyInput("/"));

addButton.addEventListener("click", autoCalculate);
subtractButton.addEventListener("click", autoCalculate);
multiplyButton.addEventListener("click", autoCalculate);
divideButton.addEventListener("click", autoCalculate);

equalButton.addEventListener("click", calculate);

clearButton.addEventListener("click", clearInput);
clearButton.addEventListener("dblclick", clearOutput);

allClearButton.addEventListener("click", clearInput);
allClearButton.addEventListener("click", clearOutput);

let calculatorResult = null,
  num1 = null,
  num2 = null,
  operator = null,
  newOperator = null,
  autoCalculated = false,
  calculated = false;

function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  return num1 / num2;
}

function operate(operator, num1, num2) {
  switch (operator) {
    case "+":
      return add(num1, num2);
    case "-":
      return subtract(num1, num2);
    case "*":
      return multiply(num1, num2);
    case "/":
      return divide(num1, num2);
  }
}

function clearInput() {
  calculatorInput.value = "0";

  calculatorResult = null;
  num1 = null;
  num2 = null;
  operator = null;

  clickedOperator = 0;
}

function clearOutput() {
  calculatorOutput.textContent = "";
}

function calculate() {
  sparse(calculatorInput.value);

  if (num1 === null || num2 === null) return;

  if (dividedByZero()) return;

  calculatorResult = operate(operator, num1, num2);
  calculatorResult = Math.round(calculatorResult * 1e12) / 1e12;
  calculatorOutput.textContent = calculatorResult;

  updateInput();

  calculated = true;
}

function autoCalculate() {
  calculated = false;

  autoCalculated = true;

  sparse(calculatorInput.value);

  if (num2 === null) return;

  calculate();
}

function modifyInput(digit) {
  let lastChar = calculatorInput.value.split(" ").join("").slice(-1);

  switch (true) {
    case ["+", "-", "*", "/"].includes(digit) &&
      ["+", "-", "*", "/"].includes(lastChar):
      return;

    case calculatorInput.value === "0" && ["+", "-", "*", "/"].includes(digit):
      return;

    case calculatorInput.value.split("").length > 19:
      return;
  }

  switch (true) {
    case ["+", "-", "*", "/"].includes(digit):
      calculatorInput.value += " " + digit + " ";

      break;
    case calculatorInput.value === "0" && digit !== ".":
      calculatorInput.value = "";
      calculatorInput.value += digit;
      break;
    case calculated === true && !["+", "-", "*", "/"].includes(lastChar):
      calculatorInput.value = "";
      calculatorInput.value += digit;

      calculated = false;
      break;
    default:
      calculatorInput.value += digit;
  }
}

function sparse(string) {
  let arr = string.split(" ").filter((filtered) => filtered !== "");

  if (arr.length === 3) {
    num1 = parseFloat(arr[0]);
    num2 = parseFloat(arr[2]);
    operator = arr[1];
  } else if (arr.length > 3) {
    num1 = parseFloat(arr[0]);
    num2 = parseFloat(arr[2]);
    operator = arr[1];
    newOperator = arr[3];
  } else {
    num2 = null;
  }
}

function updateInput() {
  if (num1 === null) return;

  num1 = calculatorResult;
  num2 = null;

  if (autoCalculated === true && newOperator !== null) {
    calculatorInput.value = num1 + " " + newOperator + " ";

    newOperator = null;
  }

  autoCalculated = false;
  operator = null;
}

function dividedByZero() {
  if (num2 === 0 && operator === "/") {
    calculatorInput.value = "Wanna fight?!";
    calculatorOutput.textContent = "Tryna crash me?!";

    calculated = true;

    return true;
  }

  return false;
}
