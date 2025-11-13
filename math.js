// Exporting (sending out) functions or variables
export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

export const myName = "Prapti";
export let age = 22

export const user = {
  name: "Prapti",
  role: "Developer",
};

export const fruits = ["apple", "banana", "mango"];

export class Person {
  constructor(name) {
    this.name = name;
  }
  sayHi() {
    console.log(`Hi, I'm ${this.name}`);
  }
}

export default function sayHello() {
  console.log("Hello!")
  console.log(",,,,,,,,,,,,")
   class Person1 {
    sayHello() {
      console.log("Hi, I’m Prapti!");
    }
  }

  const obj = new Person1();
  obj.sayHello();
}
