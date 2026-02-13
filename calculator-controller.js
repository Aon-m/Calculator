import Calculator from "./calculator-engine.js";
import CalculatorView from "./calculator-view.js";

class CalculatorController {
  constructor() {
    this.view = new CalculatorView();
    this.expression = [];
    this.input = document.querySelector(".calculator__input");
    this.lastInputType = null;
    this.view.onClick((value) => this.handleInput(value));
  }

  handleInput(value) {
    const valueTypeMap = {
      "+": "operator",
      "-": "operator",
      "×": "operator",
      "÷": "operator",
      "=": "equals",
      C: "clear",
      AC: "clear",
      "⌫": "clear",
    };

    const valueType = valueTypeMap[value] || "number";

    let lastCharArray = this.expression.slice(-1);
    let lastChar = lastCharArray[0];

    switch (true) {
      case valueType === "operator" && this.lastInputType === "operator":
        return;
      case ["+", "-", "×", "÷"].includes(value) &&
        ["+", "-", "×", "÷"].includes(lastChar):
        return;
      case ["+", "-", "×", "÷"].includes(value) && this.input.value === "0":
        return;
      case value === "." && lastChar === ".":
        return;
      case value === "." &&
        this.expression.includes(".") &&
        !this.expression.some((char) => /[\+\-\×\÷]/.test(char)):
        return;
      case value === "." &&
        this.expression.includes(".") &&
        this.expression.filter((x) => x === value).length === 2 &&
        this.expression.some((char) => /[\+\-\×\÷]/.test(char)):
        return;

      case this.expression.length === 1 &&
        (this.expression[0] === "0" || this.expression[0] === 0) &&
        ["+", "-", "×", "÷"].includes(value):
        return;

      case ["+", "-", "×", "÷"].includes(value) &&
        this.expression.some((char) => /[\+\-\×\÷]/.test(char)):
        this.autoCalculate();
    }

    if (value === "C") return this.clear();
    if (value === "AC") return this.allClear();
    if (value === "⌫") return this.deleteLastChar();
    if (value === "=") {
      this.calculate();
      this.lastInputType = "equals";
      return;
    }

    if (this.lastInputType === "equals" && valueType === "number") {
      this.expression = [value];
      this.view.updateInput(value);
    } else {
      this.expression.push(value);
      this.view.push(value);
    }
    this.lastInputType = valueType;
  }

  split() {
    let expressionCopy = [...this.expression];

    const index = expressionCopy.findIndex((value) => /[\+\-\×\÷]/.test(value));

    if (index === -1) {
      const operand = [...expressionCopy].join("");

      return [operand, null, null];
    }

    const operand1 = Number(expressionCopy.slice(0, index).join(""));
    const operator = expressionCopy[index];
    const operand2Array = expressionCopy.slice(index + 1);
    const operand2 = operand2Array.length
      ? Number(operand2Array.join(""))
      : null;

    return [operand1, operator, operand2];
  }

  calculate() {
    let expression = this.split();

    if (expression.includes(null)) {
      this.view.updateOutput(expression[0]);

      return;
    }

    let result = Calculator.calculate(expression);

    this.view.updateOutput(result);

    return result;
  }

  autoCalculate() {
    let result = this.calculate();

    this.view.updateInput(result);

    this.expression = [result];

    this.lastInputType = "operator";
  }

  deleteLastChar() {
    if (this.expression.length < 1) return;

    this.expression.pop();

    this.view.deleteLastChar();
  }

  clear() {
    this.expression = [];
    this.view.updateInput("0");
    this.lastInputType = null;
  }

  allClear() {
    this.clear();
    this.view.updateOutput("");
  }
}

export default CalculatorController;
