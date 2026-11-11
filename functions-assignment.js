function reverseString(str) {
  return Array.from(str).reverse().join("");
}

function countCharacters(str) {
  return Array.from(str).length;
}

function capitalizeWords(sentence) {
  return sentence.replace(/(^|\s)(\S)/g, (match, space, letter) =>
    space + letter.toUpperCase()
  );
}

function findMaximum(numbers) {
  if (numbers.length === 0) throw new RangeError("Array cannot be empty");
  return Math.max(...numbers);
}

function findMinimum(numbers) {
  if (numbers.length === 0) throw new RangeError("Array cannot be empty");
  return Math.min(...numbers);
}

function sumArray(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}

function filterArray(items, condition) {
  return items.filter(condition);
}

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("Factorial requires a non-negative integer");
  }

  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) return false;

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function fibonacci(terms) {
  if (!Number.isInteger(terms) || terms < 0) {
    throw new RangeError("Terms must be a non-negative integer");
  }

  const sequence = [];
  let a = 0;
  let b = 1;

  for (let i = 0; i < terms; i++) {
    sequence.push(a);
    [a, b] = [b, a + b];
  }
  return sequence;
}

// Examples
console.log(reverseString("hello"));
console.log(countCharacters("hello"));
console.log(capitalizeWords("hello world"));
console.log(findMaximum([3, 8, 2]));
console.log(findMinimum([3, 8, 2]));
console.log(sumArray([1, 2, 3, 4]));
console.log(filterArray([1, 2, 3, 4], n => n % 2 === 0));
console.log(factorial(5));
console.log(isPrime(7));
console.log(fibonacci(7));
