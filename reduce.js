/*it reduces an array to a single output
 it has two arguments, 1) accumulator: The value that keeps storing the result
                       2) currentValue: Current element being proccessed 
if we do not provide initial value then it will take first element as accumulator */

const numbers = [10, 20, 30, 40];

const total = numbers.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);  

console.log(total);

//method chaining allows you to call multiple methods on the same object in a single line of code
//Each method returns a new string, which becomes the target of the next method call.
const result = "  Hello, World!  "
  .trim()
  .toLowerCase()
  .replace("world", "JavaScript");

console.log(result);

//sort method sort the element of the array in place 

const fruit=["banana","apple","carrot"]
console.log(fruit.sort())


//every() and some() are very useful when you need to validate data or check for certain conditions in your arrays.
//They can replace loops and conditional statements
//every method return true if all the elements in the array passes the condition
// some element return true if atleast one element passes the condition 

const num = [];
const hasSomeEvenNumbers = num.some((nums) => nums % 2 === 0);

console.log(hasSomeEvenNumbers);