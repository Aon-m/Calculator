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

equalButton.addEventListener("click", displayOutput);

clearButton.addEventListener("click", clearInput);
clearButton.addEventListener("dblclick", clearOutput);

let calculatorResult = null,
  digit1 = null,
  digit2 = null,
  symbol = null;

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
  if (operator === "+") {
    return add(num1, num2);
  } else if (operator === "-") {
    return subtract(num1, num2);
  } else if (operator === "*") {
    return multiply(num1, num2);
  } else if (operator === "/") {
    return divide(num1, num2);
  }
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

  if (["+", "-", "*", "/"].includes(digit)) {
    calculatorInput.placeholder += " " + digit + " ";
  } else if (calculatorInput.placeholder === "0" && digit !== ".") {
    calculatorInput.placeholder = "";
    calculatorInput.placeholder += digit;
  } else {
    calculatorInput.placeholder += digit;
  }

  calculatorResult = calculatorInput.placeholder;
}

function clearInput() {
  calculatorInput.placeholder = "0";
}

function displayOutput() {
  calculatorOutput.textContent = calculatorResult;
}

function clearOutput() {
  calculatorOutput.textContent = "";
}
