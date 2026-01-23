// Math utilities module

const math = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => b === 0 ? "Error: Cannot divide by zero" : a / b,
  power: (a, b) => Math.pow(a, b),
  squareRoot: (a) => a < 0 ? "Error: Cannot calculate square root of negative number" : Math.sqrt(a),
  percentage: (a, b) => (a / 100) * b,
  modulus: (a, b) => b === 0 ? "Error: Cannot divide by zero" : a % b
};

module.exports = math;
