//Maintain state between function call
//inner function remembers the outer function’s variables, even after the outer one has ended.
function outer() {
  let name = "Prapti";  // outer variable

  function inner() {
    console.log("Hello, " + name);
  }

  return inner; 
}

const greet = outer(); 
greet();