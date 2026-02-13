export default class CalculatorView {
  constructor() {
    this.input = document.querySelector(".calculator__input");
    this.output = document.querySelector(".calculator__output");
    this.buttons = document.querySelectorAll("button");
  }

  updateInput(value) {
    this.input.value = value;
  }

  updateOutput(value) {
    this.output.textContent = value;
  }

  onClick(handler) {
    this.buttons.forEach((btn) => {
      btn.addEventListener("click", () => handler(btn.textContent.trim()));
    });
  }

  deleteLastChar() {
    let lastChar = this.input.value.split(" ").join("").slice(-1);

    switch (true) {
      case this.input.value.split("").length <= 1 || this.input.value === "0":
        this.input.value = "0";
        return;
      case ["+", "-", "×", "÷"].includes(lastChar):
        this.input.value = this.input.value.split("").slice(0, -3).join("");
        break;
      default:
        this.input.value = this.input.value.split("").slice(0, -1).join("");
    }
  }

  push(digit) {
    switch (true) {
      case ["+", "-", "×", "÷"].includes(digit):
        this.input.value += " " + digit + " ";
        break;
      case this.input.value === "0" && digit !== ".":
        this.input.value = "";
        this.input.value += digit;
        break;
      default:
        this.input.value += digit;
    }
  }
}
