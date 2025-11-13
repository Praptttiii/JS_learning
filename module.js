// import { add, multiply,myName , Person , fruits , user} from './math.js';  //named export
import sayHello from './math.js'; //default export 
import * as Math from './math.js'; // renaming the import as Math (importing everything from a module)


console.log(Math.add(5, 3));       
console.log("Importing Function:",Math.multiply(4, 2));  
console.log("Importing string  :",Math.myName)

// to access class method we do have to make its object 
const person1 = new Math.Person("Prapti");
person1.sayHi();  

console.log("Importing Class   :",Math.Person)
console.log("Importing Array   :",Math.fruits)
console.log("Importing objects :",Math.user)

sayHello()
