// For loop
for (let i = 1; i <= 3; i++) {
  console.log("For Loop:", i);
}

// For...in (for objects: iterating over object properties)
const student = { name: "Prapti", age: 22 };
for (let key in student) {
  console.log(`${key}: ${student[key]}`);
}

// For...of (for arrays: iterating over iterable items)
const colors = ["red", "green", "blue"];
for (let color of colors) {
  console.log("Color:", color);
}

// While loop
let count = 0;
while (count < 3) {
  console.log("While Loop:", count);
  count++;
}

// Do...while loop  we use this when we have to execute  atleast once 
let n = 0;
do {
  console.log("Do While Loop:", n);
  n++;
} while (n < 2);

// Break and Continue
for (let i = 1; i <= 5; i++) {
  if (i == 3) continue; // skip 3      == : compare only values(Loose Equality)
  if (i === 5) break;    // stop at 5   ===: compares values and datatype (Strict Equality)
  console.log("Break/Continue:", i);
}
