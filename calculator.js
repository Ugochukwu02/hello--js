// Simple Calculator

class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) {
      return "Error: Cannot divide by zero";
    }
    return a / b;
  }

  power(a, b) {
    return Math.pow(a, b);
  }

  squareRoot(a) {
    if (a < 0) {
      return "Error: Cannot calculate square root of negative number";
    }
    return Math.sqrt(a);
  }

  percentage(a, b) {
    return (a / 100) * b;
  }

  modulus(a, b) {
    if (b === 0) {
      return "Error: Cannot divide by zero";
    }
    return a % b;
  }
}

// Create calculator instance
const calc = new Calculator();

// Example usage
console.log("Simple Calculator");
console.log("================");
console.log("10 + 5 =", calc.add(10, 5));
console.log("10 - 5 =", calc.subtract(10, 5));
console.log("10 * 5 =", calc.multiply(10, 5));
console.log("10 / 5 =", calc.divide(10, 5));
console.log("10 / 0 =", calc.divide(10, 0));
console.log("2 ^ 3 =", calc.power(2, 3));
console.log("√16 =", calc.squareRoot(16));
console.log("20% of 100 =", calc.percentage(20, 100));
console.log("10 % 3 =", calc.modulus(10, 3));

module.exports = Calculator;
