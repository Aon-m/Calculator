export default class Calculator {
  static calculate([num1, operator, num2]) {
    num1 = Number(num1);
    num2 = Number(num2);

    switch (operator) {
      case "+": return num1 + num2;
      case "-": return num1 - num2;
      case "*":
      case "×": return num1 * num2;
      case "/":
      case "÷": return num2 === 0 ? Infinity : num1 / num2;
    }
  }
}
