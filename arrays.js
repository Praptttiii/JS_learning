// Array creation
let fruits = ["apple", "banana", "cherry"];
console.log("Fruits:", fruits);

// Access & Update
console.log("First fruit:", fruits[0]);
fruits[1] = "mango";
console.log("Updated fruits:", fruits);

// Common Array Methods (this methods directly modifies the original array)
fruits.push("orange"); // add at end
fruits.pop();          // remove lasts
fruits.unshift("grape"); // add at start
fruits.shift();          // remove first
console.log("After methods:", fruits);

// Array Destructuring
const [first, second] = fruits;
console.log("First two fruits:", first, second);

// String ↔ Array methods
const text = "Hello World";
const splitArray = text.split(" ");   // split into array (creates a new array)
const reversed = splitArray.reverse(); // reverse array
const joined = reversed.join(" ");     // join back into string (creates a new string)
console.log("Reversed string:", joined);
