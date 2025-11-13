//it is used to create a new array using existing one 
//his method does not modify the original array but instead returns a new array
// it has three argument element , index and array

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((num) => num * 2);
console.log(numbers); // [1, 2, 3, 4, 5]
console.log(doubled); // [2, 4, 6, 8, 10]

const numberss = [10,20,30,40].map((element , index, array) => {
  console.log("Element:", element, "at index:", index, "in array:", array);
  return element * 2;
});