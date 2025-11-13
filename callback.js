//function is passed as an argument to another function
//It's a way to ensure that certain code doesn't execute until a previous operation has been completed.

let fruits = ["Apple","Banana","Grapes"];

fruits.forEach(function(fruit) {
  console.log(fruit);
});

let numbers1 = [1, 2, 3, 4, 5];
numbers1.forEach((number, index, array) => {
  console.log(`Element ${number} is at index ${index} in array ${array}`);
});


function greet(name) {
  console.log("Hello, " + name);
}

function processUserInput(callback) {
  const name = "Prapti";
  callback(name); // calling the passed function
}

processUserInput(greet)