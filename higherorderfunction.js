function doTwice(action) {
  action();
  action();
}

function sayHello() {
  console.log("Hello, Prapti!");
}

doTwice(sayHello);  //passes function as an argument



function makeMultiplier(multiplier) {    
  return function (number) {
    return number * multiplier; //returning functions
  };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double(5)); 
console.log(triple(5));