function reverseString(str) {
  return str.split("").reverse().join("");
}

// Count the number of characters in a string
function countCharacters(str) {
  return str.length;
}

// Capitalize the first letter of each word in a sentence
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) =>
      word.length > 0 ? word[0].toUpperCase() + word.slice(1).toLowerCase() : word
    )
    .join(" ");
}

function findMax(arr) {
  if (arr.length === 0) return undefined;
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

// Find the minimum value in an array of numbers
function findMin(arr) {
  if (arr.length === 0) return undefined;
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) min = arr[i];
  }
  return min;
}

// Sum of all elements in an array
function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}

// Filter elements based on a condition (a callback function)
function filterArray(arr, condition) {
  const result = [];
  for (const item of arr) {
    if (condition(item)) result.push(item);
  }
  return result;
}

// Factorial of a non-negative integer
function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Factorial is only defined for non-negative integers.");
  }
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

// Check whether a number is prime
function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

// Generate the Fibonacci sequence up to a given number of terms
function fibonacci(terms) {
  const sequence = [];
  let a = 0;
  let b = 1;
  for (let i = 0; i < terms; i++) {
    sequence.push(a);
    [a, b] = [b, a + b];
  }
  return sequence;
}

/* ---------------------------
   TESTS / DEMO
---------------------------- */

console.log("--- String Functions ---");
console.log(reverseString("hello"));                    // "olleh"
console.log(countCharacters("JavaScript"));             // 10
console.log(capitalizeWords("hello brave new world"));  // "Hello Brave New World"

console.log("--- Array Functions ---");
const numbers = [4, 9, 2, 15, 7, -3];
console.log(findMax(numbers));                          // 15
console.log(findMin(numbers));                          // -3
console.log(sumArray(numbers));                         // 34
console.log(filterArray(numbers, (n) => n % 2 === 0));  // [4, 2]
console.log(filterArray(numbers, (n) => n > 5));        // [9, 15, 7]

console.log("--- Math Functions ---");
console.log(factorial(5));                              // 120
console.log(factorial(0));                              // 1
console.log(isPrime(17));                               // true
console.log(isPrime(18));                               // false
console.log(fibonacci(10));                             // [0,1,1,2,3,5,8,13,21,34]