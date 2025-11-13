// creates a new array from original array which passes the test
// it has three argument element , index and array

const numbers = [3,5,7];
const evenNumbers = numbers.filter((num) => num % 2 === 0);

console.log("Original Array:",numbers)
console.log("Filtered Array:",evenNumbers)