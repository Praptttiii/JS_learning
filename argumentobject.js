// old syntax  , arguments object is array-like , 
// it does not have built in array methods
//The arguments object is a special built-in object available inside all non-arrow functions in JavaScript.
// it is used when You don’t know how many arguments will be passed
// does not work with arrow functions
function logArgs() {
  return arguments.length
}
console.log(logArgs(1, 2, 3))
console.log(logArgs("example"))


//ES6, works with arrow functions, real array , rest paramaeter is array instance 
function showNumbers(...nums) {
  console.log(nums);
}
showNumbers(10, 20);
showNumbers(1, 2, 3, 4, 5);

