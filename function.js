function multiply(a, b, c) {
  if (a === b || a === c || b === c) {
    return "Error: Numbers must be different!";
  }
  return a * b * c;
}

let result = multiply(2, 3, 4); // 24

const convertToSeconds = function(minutes) {
  return minutes * 60;
};

let seconds = convertToSeconds(5); 

function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5 / 9;
}

let tempC = fahrenheitToCelsius(100);

function reverseString(str) {
  return str.split('').reverse().join('');
}

let reversed = reverseString("Hello"); 

function countVowels(str) {
  let count = 0;
  const vowels = "aeiouAEIOU";
  for (let char of str) {
    if (vowels.includes(char)) count++;
  }
  return count;
}

let vowelCount = countVowels("Javascript"); 


function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

console.log(isPrime(2));  // true
console.log(isPrime(4));  // false
console.log(isPrime(7));  // true
console.log(isPrime(10)); // false
 