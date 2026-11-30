// 1. sum(n) - sums 0 to n, only if n is an integer (no Number.isInteger or regex)
function sum(n) {
  if (typeof n !== "number" || n % 1 !== 0) {
    return "The value passed is not a number";
  }

  let total = 0;

  if (n >= 0) {
    for (let i = 0; i <= n; i++) {
      total += i;
    }
  } else {
    for (let i = 0; i >= n; i--) {
      total += i;
    }
  }

  return total;
}

console.log("sum(5):", sum(5)); // 15
console.log("sum(0):", sum(0)); // 0
console.log("sum(-3):", sum(-3)); // -6
console.log("sum(3.5):", sum(3.5)); // "The value passed is not a number"
console.log("sum('5'):", sum("5")); // "The value passed is not a number"
console.log("sum(NaN):", sum(NaN)); // "The value passed is not a number"


// 2. factorial(num) - prints the factorial of the entered number
function factorial(num) {
  if (typeof num !== "number" || num % 1 !== 0 || num < 0) {
    console.log("Please enter a non-negative whole number");
    return;
  }

  let result = 1;
  for (let i = num; i >= 1; i--) {
    result *= i;
  }

  console.log(result);
}

factorial(4); // 24
factorial(5); // 120
factorial(0); // 1


// 3. funkyMath - handles 2, 3, or 4 arguments
function funkyMath(...args) {
  if (args.length === 2) {
    return args[0] - args[1];
  } else if (args.length === 3) {
    return args[0] + args[1] + args[2];
  } else if (args.length === 4) {
    let firstSum = args[0] + args[1];
    let secondSum = args[2] + args[3];
    return firstSum / secondSum;
  } else {
    return "Please provide 2, 3, or 4 numbers";
  }
}

console.log("funkyMath(10, 4):", funkyMath(10, 4)); // 6
console.log("funkyMath(2, 5, 3):", funkyMath(2, 5, 3)); // 10
console.log("funkyMath(8, 2, 3, 5):", funkyMath(8, 2, 3, 5)); // 1.25


// 4. Remove odd numbers into a new array + Bonus: sort smallest to biggest
let originalNumbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];

for (let i = 0; i < originalNumbers.length; i++) {
  if (originalNumbers[i] % 2 !== 0) {
    oddNumbers.push(originalNumbers[i]);
  }
}

console.log("Odd numbers (unsorted):", oddNumbers); // [1, 33, 45]

// Bonus: sort smallest to biggest numerically
oddNumbers.sort(function (a, b) {
  return a - b;
});

console.log("Odd numbers (sorted):", oddNumbers); // [1, 33, 45]


// 5, 6, 7. Object 'me': create, add 'favourite food', delete 'age'
let me = {
  firstName: "Yolisa",
  lastName: "Matshabane",
  age: 22,
  favouriteColour: "Blue",
  dreamCar: "Mercedes-Benz"
};

// Add new property
me["favourite food"] = "Braai meat";

// Delete age property
delete me.age;

console.log("Object me:", me);

