// Object creation
const person = {
  name: "Prapti",
  age: 22,
  address: {
    city: "Ahmedabad",
    country: "India"
  }
};

// Accessing values
console.log("Name:", person.name);
console.log("City:", person.address.city);

// Optional Chaining (safe way to access deeply nested object properties without getting errors)
console.log("State:", person.address?.state ?? "Not available");

// JSON methods
const jsonString = JSON.stringify(person);
console.log("JSON String:", jsonString);

const parsedObj = JSON.parse(jsonString);
console.log("Parsed Object:", parsedObj);
