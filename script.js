const calculatorInput = document.querySelector(".calculator__input");
const calculatorOutput = document.querySelector(".calculator__output");

const clearButton = document.querySelector("#clear");
const deleteButton = document.querySelector("#delete");
const bracketLeftButton = document.querySelector("#bracket-left");
const bracketRightButton = document.querySelector("#bracket-right");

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
const addButton = document.querySelector("#add");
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

bracketLeftButton.addEventListener("click", () => modifyInput("("));
bracketRightButton.addEventListener("click", () => modifyInput(")"));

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

let calculatorResult = null,
  num1 = null,
  num2 = null,
  operator = null,
  clickedOperator = 0;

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
  calculatorInput.placeholder = "0";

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
  sparse(calculatorInput.placeholder);

  if (num1 === null || num2 === null) return;

  calculatorResult = operate(operator, num1, num2);
  calculatorOutput.textContent = calculatorResult;

  updateInput();
}

function autoCalculate() {
  sparse(calculatorInput.placeholder);

  if (num2 === null) return;

  calculate();
}

function modifyInput(digit) {
  let lastChar = calculatorInput.placeholder.split(" ").join("").slice(-1);

  switch (true) {
    case ["+", "-", "*", "/", ")"].includes(digit) &&
      ["+", "-", "*", "/"].includes(lastChar):
      return;

    case digit === ")" && lastChar !== "(":
      return;

    case calculatorInput.placeholder === "0" &&
      [")", "+", "-", "*", "/"].includes(digit):
      return;
  }

  switch (true) {
    case ["+", "-", "*", "/"].includes(digit):
      calculatorInput.placeholder += " " + digit + " ";

      if (!isNaN(parseFloat(lastChar))) {
        clickedOperator += 1;
      }
      break;
    case calculatorInput.placeholder === "0" && digit !== ".":
      calculatorInput.placeholder = "";
      calculatorInput.placeholder += digit;
      break;
    case num1 === calculatorResult && num1 !== null:
      calculatorInput.placeholder = "";
      calculatorInput.placeholder += digit;

      clickedOperator = 0;
      updateInput();
      break;
    default:
      calculatorInput.placeholder += digit;
  }

  updateInput();
}

function sparse(string) {
  let arr = string.split(" ").filter((filtered) => filtered !== "");
  if (arr.length === 3) {
    num1 = parseFloat(arr[0]);
    num2 = parseFloat(arr[2]);
    operator = arr[1];
  } else {
    num2 = null;
  }
}

function updateInput() {
  num1 = calculatorResult;
  num2 = null;
  operator = null;

  if (clickedOperator >= 2 && num1 !== null) {
    calculatorInput.placeholder = num1;
  } else if (clickedOperator === 0) {
    num1 = null;
    calculatorResult = null;
  }
}
