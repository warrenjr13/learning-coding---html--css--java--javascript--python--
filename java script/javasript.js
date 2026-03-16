// 1. Variables and Data Types

// Using 'let' for reassignable variables
let greeting = "Hello, JavaScript!"; // String
let year = 2023; // Number
let isActive = true; // Boolean

// Using 'const' for variables that won't be reassigned
const PI = 3.14159;
const appName = "ConceptExplorer";

// 'var' is an older keyword, generally prefer 'let' or 'const'
var oldWay = "This is var";

// Null and Undefined
let emptyValue = null;
let notAssigned; // This will be undefined

console.log("--- Variables and Data Types ---");
console.log("Greeting:", greeting);
console.log("Year:", year);
console.log("Is Active:", isActive);
console.log("PI:", PI);
console.log("App Name:", appName);
console.log("Old Way:", oldWay);
console.log("Empty Value:", emptyValue);
console.log("Not Assigned:", notAssigned);

// 2. Arrays
const fruits = ["Apple", "Banana", "Cherry"];
console.log("\n--- Arrays ---");
console.log("Fruits:", fruits);
console.log("First fruit:", fruits[0]);
fruits.push("Date"); // Add an element
console.log("Fruits after push:", fruits);

// 3. Objects
const person = {
  firstName: "John",
  lastName: "Doe",
  age: 30,
  isStudent: false,
  address: {
    street: "123 Main St",
    city: "Anytown",
  },
};
console.log("\n--- Objects ---");
console.log("Person:", person);
console.log("Person's full name:", person.firstName + " " + person.lastName);
console.log("Person's city:", person.address.city);

// 4. Operators
let a = 10;
let b = 5;

console.log("\n--- Operators ---");
console.log("Addition (a + b):", a + b);
console.log("Subtraction (a - b):", a - b);
console.log("Multiplication (a * b):", a * b);
console.log("Division (a / b):", a / b);
console.log("Modulus (a % b):", a % b);

console.log("Equality (a == 10):", a == 10); // Loose equality
console.log("Strict Equality (a === '10'):", a === "10"); // Strict equality
console.log("Inequality (a != 5):", a != 5);
console.log("Greater than (a > b):", a > b);

let x = true;
let y = false;
console.log("Logical AND (x && y):", x && y);
console.log("Logical OR (x || y):", x || y);
console.log("Logical NOT (!x):", !x);

// 5. Control Flow - If/Else
console.log("\n--- Control Flow (If/Else) ---");
let temperature = 25;
if (temperature > 30) {
  console.log("It's hot!");
} else if (temperature > 20) {
  console.log("It's warm.");
} else {
  console.log("It's cool.");
}

// 6. Control Flow - Switch
console.log("\n--- Control Flow (Switch) ---");
let day = "Monday";
switch (day) {
  case "Monday":
    console.log("Start of the week.");
    break;
  case "Friday":
    console.log("End of the week.");
    break;
  default:
    console.log("Mid-week or weekend.");
}

// 7. Control Flow - For Loop
console.log("\n--- Control Flow (For Loop) ---");
for (let i = 0; i < fruits.length; i++) {
  console.log("Fruit " + (i + 1) + ": " + fruits[i]);
}

// 8. Control Flow - While Loop
console.log("\n--- Control Flow (While Loop) ---");
let count = 0;
while (count < 3) {
  console.log("Count:", count);
  count++;
}

// 9. Functions

// Function Declaration
function greet(name) {
  return "Hello, " + name + "!";
}
console.log("\n--- Functions ---");
console.log(greet("Alice"));

// Function Expression
const multiply = function (num1, num2) {
  return num1 * num2;
};
console.log("Multiply 4 and 6:", multiply(4, 6));

// Arrow Function
const add = (num1, num2) => num1 + num2;
console.log("Add 5 and 7:", add(5, 7));

// Function with default parameter
function sayHi(name = "Guest") {
  console.log("Hi, " + name + "!");
}
sayHi();
sayHi("Bob");

// 10. Event Listener (conceptual - requires an HTML context)
// This code would typically be used in a web browser with an HTML element.
// document.getElementById("myButton").addEventListener("click", () => {
//     console.log("Button clicked!");
// });

// 11. Ternary Operator
let isRaining = true;
let weatherMessage = isRaining ? "Bring an umbrella." : "Enjoy the sun.";
console.log("\n--- Ternary Operator ---");
console.log(weatherMessage);

//more java script knowledge

// comprehensive_javascript.js
// This script aims to cover a broad spectrum of JavaScript programming concepts,
// built-in functions, data structures, and common programming paradigms.
// It is designed as a learning resource with detailed comments.

console.log("--- JavaScript Comprehensive Concepts Demonstration ---");
console.log("===================================================");

// SECTION 1: BASIC SYNTAX, VARIABLES, AND DATA TYPES
console.log("\nSECTION 1: BASIC SYNTAX, VARIABLES, AND DATA TYPES");
console.log("-------------------------------------------------");

// 1.1 Variables and Assignment
// JavaScript variables can be declared using 'var', 'let', or 'const'.
// 'let' and 'const' are preferred for block-scoping and avoiding common pitfalls of 'var'.

// 'let': Reassignable, block-scoped
let myInteger = 10; // Number (integer)
let myFloat = 20.5; // Number (float)
let myString = "Hello, JavaScript World!"; // String
let myBoolean = true; // Boolean
let myNull = null; // Null (intentional absence of any object value)
let myUndefined; // Undefined (variable declared but not assigned a value)

// 'const': Cannot be reassigned, block-scoped. Must be initialized.
const PI = 3.14159;
const APP_NAME = "JSConceptExplorer";

// 'var': Older keyword, function-scoped (or global), can be hoisted (less predictable).
var oldWayVar = "This is a var variable";

console.log(`Integer: ${myInteger} (Type: ${typeof myInteger})`);
console.log(`Float: ${myFloat} (Type: ${typeof myFloat})`);
console.log(`String: '${myString}' (Type: ${typeof myString})`);
console.log(`Boolean: ${myBoolean} (Type: ${typeof myBoolean})`);
console.log(
  `Null: ${myNull} (Type: ${typeof myNull}) - Note: typeof null is 'object' (a historical bug)`,
);
console.log(`Undefined: ${myUndefined} (Type: ${typeof myUndefined})`);
console.log(`PI (const): ${PI}, App Name (const): ${APP_NAME}`);
console.log(`Old Way Var: ${oldWayVar} (Type: ${typeof oldWayVar})`);

// Other primitive types (ES6+)
const mySymbol = Symbol("description"); // Symbol (unique identifier)
const myBigInt = 1234567890123456789012345678901234567890n; // BigInt (for very large integers)
console.log(`Symbol: ${String(mySymbol)} (Type: ${typeof mySymbol})`);
console.log(`BigInt: ${myBigInt} (Type: ${typeof myBigInt})`);

// 1.2 Basic Operations
// Arithmetic operations
let sumResult = myInteger + 5;
let diffResult = myFloat - 10;
let prodResult = myInteger * myFloat;
let divResult = myFloat / 2;
let modResult = myInteger % 3;
let powerResult = 2 ** 3; // Exponentiation operator

console.log(
  `Sum: ${sumResult}, Difference: ${diffResult}, Product: ${prodResult}`,
);
console.log(
  `Division: ${divResult}, Modulus: ${modResult}, Power: ${powerResult}`,
);

// String operations
let greeting = "Hello";
let userName = "Alice";
let fullMessage = greeting + ", " + userName + "!"; // Concatenation
let repeatedString = "JavaScript ".repeat(3); // repeat() method
let templateLiteral = `My name is ${userName} and I am ${myInteger} years old.`; // Template literal (backticks)

console.log(`Full message: ${fullMessage}`);
console.log(`Repeated string: ${repeatedString}`);
console.log(`Template Literal: ${templateLiteral}`);

// Comparison Operators
console.log(
  `Is 10 equal to '10'? ${10 == "10"} (Loose equality, type coercion)`,
);
console.log(
  `Is 10 strictly equal to '10'? ${10 === "10"} (Strict equality, no type coercion)`,
);
console.log(`Is 10 not equal to 5? ${10 != 5}`);
console.log(`Is 10 greater than 5? ${10 > 5}`);

// Logical Operators
let isTrue = true;
let isFalse = false;
console.log(`Logical AND (true && false): ${isTrue && isFalse}`);
console.log(`Logical OR (true || false): ${isTrue || isFalse}`);
console.log(`Logical NOT (!true): ${!isTrue}`);

// SECTION 2: BUILT-IN DATA STRUCTURES
console.log("\nSECTION 2: BUILT-IN DATA STRUCTURES");
console.log("------------------------------------");

// 2.1 Arrays (Mutable, Ordered Collections)
// Arrays can hold items of different types.
let myArray = [1, 2, "three", true, 4.0];
console.log(`Original array: ${myArray}`);

// Array operations
myArray.push("five"); // Add an item to the end
myArray.unshift("zero"); // Add an item to the beginning
let poppedItem = myArray.pop(); // Remove and return item from the end
let shiftedItem = myArray.shift(); // Remove and return item from the beginning
myArray.splice(1, 1, "inserted"); // (index, deleteCount, items_to_add...)
myArray[0] = 100; // Modify an item by index
let slicedArray = myArray.slice(1, 4); // Slicing: (start, end) (end is exclusive)
let reversedArray = myArray.reverse(); // Reverses the array in place
let indexOfThree = myArray.indexOf("three"); // Find index of an element

console.log(`Array after modifications: ${myArray}`);
console.log(`Popped item: ${poppedItem}, Shifted item: ${shiftedItem}`);
console.log(`Sliced array (index 1 to 3): ${slicedArray}`);
console.log(`Reversed array: ${reversedArray}`);
console.log(`Index of "three": ${indexOfThree}`);
console.log(`Length of array: ${myArray.length}`); // length property

// Iterating arrays
console.log("Array iteration with forEach:");
myArray.forEach((item) => console.log(`  - ${item}`));

// 2.2 Objects (Key-Value Pairs)
// The most fundamental composite data type in JS. Keys are strings (or Symbols).
let myObject = {
  name: "Bob",
  age: 25,
  city: "New York",
  isStudent: false,
  address: {
    // Nested object
    street: "123 Main St",
    zip: "10001",
  },
};
console.log(`Original object:`, myObject);

// Object operations
console.log(`Name from object (dot notation): ${myObject.name}`);
console.log(`City from object (bracket notation): ${myObject["city"]}`);
myObject.age = 26; // Modify a value
myObject.occupation = "Engineer"; // Add a new key-value pair
delete myObject.isStudent; // Remove a key-value pair

console.log(`Object after modifications:`, myObject);
console.log(`Object keys: ${Object.keys(myObject)}`); // Returns array of keys
console.log(`Object values: ${Object.values(myObject)}`); // Returns array of values
console.log(`Object entries:`, Object.entries(myObject)); // Returns array of [key, value] pairs

// 2.3 Sets (Mutable, Unordered Collections of Unique Elements)
let mySet = new Set([1, 2, 3, 2, 4]); // Duplicate '2' will be removed
let anotherSet = new Set([3, 4, 5, 6]);
console.log(`Original Set:`, mySet);

// Set operations
mySet.add(5); // Add an element
mySet.delete(1); // Remove an element
console.log(`Set after modification:`, mySet);
console.log(`Does set have 3? ${mySet.has(3)}`);
console.log(`Size of set: ${mySet.size}`);

// Set operations (conceptual, often done with conversion to array or loop)
let unionSet = new Set([...mySet, ...anotherSet]);
let intersectionSet = new Set([...mySet].filter((x) => anotherSet.has(x)));
console.log(`Union Set:`, unionSet);
console.log(`Intersection Set:`, intersectionSet);

// 2.4 Maps (Mutable, Ordered Key-Value Pairs, Keys can be any type)
let myMap = new Map();
myMap.set("name", "Charlie");
myMap.set(1, "One");
myMap.set(myObject, "Reference to myObject"); // Object as a key
console.log(`Original Map:`, myMap);

// Map operations
console.log(`Value for 'name': ${myMap.get("name")}`);
myMap.set("name", "Charles"); // Update value
myMap.delete(1); // Delete by key
console.log(`Map after modification:`, myMap);
console.log(`Does map have 'name'? ${myMap.has("name")}`);
console.log(`Size of map: ${myMap.size}`);
myMap.forEach((value, key) => console.log(`  Map item: ${key} -> ${value}`));
myMap.clear(); // Clear all entries
console.log(`Map after clearing:`, myMap);

// SECTION 3: CONTROL FLOW
console.log("\nSECTION 3: CONTROL FLOW");
console.log("-----------------------");

// 3.1 Conditional Statements (if, else if, else)
let temperature = 22;
if (temperature > 30) {
  console.log("It's a hot day!");
} else if (temperature > 20) {
  console.log("It's a warm day.");
} else {
  console.log("It's a cool day.");
}

// Ternary Operator (Conditional Operator)
let personStatus = myObject.age >= 18 ? "Adult" : "Minor";
console.log(`Person status: ${personStatus}`);

// 3.2 Switch Statement
let dayOfWeek = "Wednesday";
switch (dayOfWeek) {
  case "Monday":
    console.log("Start of the work week.");
    break; // Important to break to prevent fall-through
  case "Friday":
    console.log("End of the work week!");
    break;
  default:
    console.log("Mid-week or weekend.");
}

// 3.3 Loops (for, while, do-while, for...of, for...in)

// For loop with a classic counter
console.log("\nFor loop (classic):");
for (let i = 0; i < 3; i++) {
  console.log(`  - Classic loop iteration ${i}`);
}

// For...of loop (for iterating over iterable objects like arrays, strings, sets, maps)
console.log("For...of loop through an array:");
for (const fruit of ["apple", "banana", "cherry"]) {
  console.log(`  - ${fruit}`);
}

// For...in loop (for iterating over enumerable properties of an object)
console.log("For...in loop through an object keys:");
for (const key in myObject) {
  // It's good practice to use hasOwnProperty to avoid iterating over inherited properties
  if (myObject.hasOwnProperty(key)) {
    console.log(`  - Key: ${key}, Value: ${myObject[key]}`);
  }
}

// While loop
console.log("While loop counting down:");
let count = 3;
while (count > 0) {
  console.log(`  - Countdown: ${count}`);
  count--;
}

// Do-While loop (ensures the block runs at least once)
console.log("Do-While loop:");
let doWhileCount = 0;
do {
  console.log(`  - Do-While count: ${doWhileCount}`);
  doWhileCount++;
} while (doWhileCount < 1);

// Loop control statements: break, continue
console.log("Loop with break and continue:");
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    // Skip even numbers
    continue;
  }
  if (i > 7) {
    // Stop when i is greater than 7
    break;
  }
  console.log(`  - Odd number (less than 8): ${i}`);
}

// SECTION 4: FUNCTIONS
console.log("\nSECTION 4: FUNCTIONS");
console.log("--------------------");

// 4.1 Function Declaration
function greetPerson(name) {
  // This is a JSDoc comment, commonly used for documentation in JS.
  /**
   * This function takes a name as an argument and returns a greeting string.
   * @param {string} name - The name of the person to greet.
   * @returns {string} A greeting message.
   */
  return `Greetings, ${name}!`;
}
console.log(greetPerson("Charlie"));

// 4.2 Function Expression
// Assigning an anonymous function to a variable.
const multiplyNumbers = function (num1, num2) {
  return num1 * num2;
};
console.log(`Multiply 4 and 6: ${multiplyNumbers(4, 6)}`);

// 4.3 Arrow Functions (ES6+)
// A more concise syntax for writing functions. Implicit return for single expressions.
const addNumbers = (num1, num2) => num1 + num2;
console.log(`Add 5 and 7: ${addNumbers(5, 7)}`);

const sayHello = (name) => console.log(`Hello, ${name}!`); // Single parameter, no parentheses needed
sayHello("Diana");

// 4.4 Function Arguments (Default, Rest, Spread)
function complexFunction(param1, param2 = "default", ...restArgs) {
  // 'param2' has a default value if not provided.
  // '...restArgs' gathers an arbitrary number of remaining positional arguments into an array.
  console.log(`\n  - param1: ${param1}`);
  console.log(`  - param2: ${param2}`);
  console.log(`  - restArgs (array):`, restArgs);
}

console.log("Calling complexFunction:");
complexFunction("value1"); // param2 uses default
complexFunction("value1", "custom_value2", 1, 2, 3); // ...restArgs becomes [1, 2, 3]

// Spread operator (...) for expanding iterables into individual elements
const arr1 = [1, 2];
const arr2 = [3, 4];
const combinedArray = [...arr1, ...arr2, 5]; // [1, 2, 3, 4, 5]
console.log(`Combined array with spread:`, combinedArray);

const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const combinedObject = { ...obj1, ...obj2, e: 5 }; // { a: 1, b: 2, c: 3, d: 4, e: 5 }
console.log(`Combined object with spread:`, combinedObject);

// SECTION 5: OBJECT-ORIENTED PROGRAMMING (OOP)
console.log("\nSECTION 5: OBJECT-ORIENTED PROGRAMMING (OOP)");
console.log("------------------------------------------");

// 5.1 Classes and Objects (ES6+)
// Classes are blueprints for creating objects (instances).
class Dog {
  // Class property (modern JS syntax) - shared by all instances, defined directly on the class
  static species = "Canis familiaris";

  constructor(name, breed, age) {
    /**
     * The constructor method. Initializes new objects.
     * 'this' refers to the instance being created.
     */
    this.name = name; // Instance properties
    this.breed = breed;
    this.age = age;
  }

  bark() {
    /** Instance method: performs an action related to the object. */
    return `${this.name} barks: Woof! Woof!`;
  }

  getAgeInHumanYears() {
    /** Calculates approximate human age. */
    return this.age * 7;
  }

  // Static method: belongs to the class itself, not to instances.
  static compareAges(dog1, dog2) {
    if (dog1.age > dog2.age) return `${dog1.name} is older than ${dog2.name}.`;
    if (dog2.age > dog1.age) return `${dog2.name} is older than ${dog1.name}.`;
    return `${dog1.name} and ${dog2.name} are the same age.`;
  }
}

// Creating objects (instances) of the Dog class
const myDog = new Dog("Buddy", "Golden Retriever", 3);
const yourDog = new Dog("Lucy", "Labrador", 5);

console.log(
  `My dog's name: ${myDog.name}, Breed: ${myDog.breed}, Age: ${myDog.age}`,
);
console.log(
  `Your dog's name: ${yourDog.name}, Breed: ${yourDog.breed}, Age: ${yourDog.age}`,
);
console.log(`Buddy's species (static property): ${Dog.species}`); // Access static property via class
console.log(myDog.bark());
console.log(
  `${myDog.name} is approximately ${myDog.getAgeInHumanYears()} human years old.`,
);
console.log(Dog.compareAges(myDog, yourDog)); // Call static method via class

// 5.2 Inheritance
// A class can inherit attributes and methods from another class (parent/base class) using 'extends'.
class WorkingDog extends Dog {
  // WorkingDog inherits from Dog
  constructor(name, breed, age, job) {
    super(name, breed, age); // Call parent class's constructor
    this.job = job;
  }

  performJob() {
    return `${this.name} is performing its job as a ${this.job}.`;
  }

  // Method overriding: changing the behavior of an inherited method
  bark() {
    return `${this.name} barks: *intense working barks*`;
  }
}

const serviceDog = new WorkingDog("Max", "German Shepherd", 4, "Service Dog");
console.log(`\nService dog's name: ${serviceDog.name}, Job: ${serviceDog.job}`);
console.log(serviceDog.bark()); // Overridden method
console.log(serviceDog.performJob()); // New method in subclass
console.log(`${serviceDog.name}'s species: ${WorkingDog.species}`); // Inherited static property

// SECTION 6: ERROR HANDLING
console.log("\nSECTION 6: ERROR HANDLING");
console.log("-------------------------");

// Using try-catch-finally to handle exceptions (errors)
function safeDivision(numerator, denominator) {
  try {
    if (typeof numerator !== "number" || typeof denominator !== "number") {
      throw new TypeError("Inputs must be numbers.");
    }
    if (denominator === 0) {
      throw new Error("Cannot divide by zero!");
    }
    let result = numerator / denominator;
    console.log("  Division successful.");
    return result;
  } catch (error) {
    console.error(`  Error: ${error.name} - ${error.message}`);
    return null;
  } finally {
    console.log("  Division attempt finished.");
  }
}

console.log("\nAttempting safe division:");
console.log(`Result 10 / 2: ${safeDivision(10, 2)}`);
console.log(`Result 10 / 0: ${safeDivision(10, 0)}`);
console.log(`Result 'a' / 2: ${safeDivision("a", 2)}`);

// SECTION 7: ASYNCHRONOUS JAVASCRIPT
console.log("\nSECTION 7: ASYNCHRONOUS JAVASCRIPT");
console.log("---------------------------------");

// JavaScript is single-threaded, but uses an event loop for asynchronous operations.

// 7.1 Callbacks (older approach)
function fetchDataWithCallback(callback) {
  console.log("  Fetching data (with callback)...");
  setTimeout(() => {
    // Simulate network request delay
    const data = { id: 1, value: "Async Data" };
    console.log("  Data fetched (callback).");
    callback(data);
  }, 1000); // 1-second delay
}

// fetchDataWithCallback(data => {
//     console.log("  Callback received data:", data);
// });

// 7.2 Promises (modern way to handle async operations, avoid 'callback hell')
function fetchDataWithPromise() {
  return new Promise((resolve, reject) => {
    console.log("  Fetching data (with promise)...");
    setTimeout(() => {
      const success = true; // Simulate success or failure
      if (success) {
        const data = { id: 2, value: "Promised Data" };
        console.log("  Data fetched (promise).");
        resolve(data); // Resolve the promise on success
      } else {
        reject("Failed to fetch data!"); // Reject the promise on failure
      }
    }, 1500);
  });
}

// fetchDataWithPromise()
//     .then(data => {
//         console.log("  Promise resolved with data:", data);
//         return data.value; // Chain promises
//     })
//     .then(value => {
//         console.log("  Chained promise received value:", value);
//     })
//     .catch(error => {
//         console.error("  Promise caught error:", error);
//     })
//     .finally(() => {
//         console.log("  Promise chain finished.");
//     });

// 7.3 Async/Await (syntactic sugar over Promises, makes async code look synchronous)
async function fetchAndProcessData() {
  console.log("  Initiating async/await process...");
  try {
    const data = await fetchDataWithPromise(); // 'await' pauses execution until promise resolves
    console.log("  Async/Await received data:", data);

    const processedData = { ...data, processed: true };
    return processedData;
  } catch (error) {
    console.error("  Async/Await caught error:", error);
    throw error; // Re-throw to propagate the error
  } finally {
    console.log("  Async/Await process finished.");
  }
}

// Uncomment to run async functions. Note: These will run after synchronous code.
// (async () => {
//     try {
//         const finalResult = await fetchAndProcessData();
//         console.log("  Final async/await result:", finalResult);
//     } catch (e) {
//         console.error("  Top-level async error:", e);
//     }
// })();

// 7.4 Timers
// setTimeout: Executes a function once after a delay
setTimeout(() => {
  console.log("  This message appears after 2 seconds (setTimeout).");
}, 2000);

// setInterval: Executes a function repeatedly with a fixed delay
let intervalCount = 0;
const intervalId = setInterval(() => {
  console.log(`  Interval tick ${++intervalCount} (every 1 second).`);
  if (intervalCount === 3) {
    clearInterval(intervalId); // Stop the interval after 3 ticks
    console.log("  Interval stopped.");
  }
}, 1000);

// SECTION 8: MODERN JAVASCRIPT FEATURES
console.log("\nSECTION 8: MODERN JAVASCRIPT FEATURES");
console.log("------------------------------------");

// 8.1 Destructuring Assignment (ES6+)
// Unpack values from arrays or properties from objects into distinct variables.
const personInfo = { firstName: "Jane", lastName: "Doe", age: 30 };
const { firstName, age } = personInfo; // Object destructuring
console.log(`  Destructured: First Name: ${firstName}, Age: ${age}`);

const colors = ["red", "green", "blue"];
const [firstColor, secondColor, thirdColor] = colors; // Array destructuring
console.log(
  `  Destructured: First Color: ${firstColor}, Second Color: ${secondColor}`,
);

// With rest syntax in destructuring
const [head, ...tail] = colors;
console.log(`  Head: ${head}, Tail: ${tail}`); // head is "red", tail is ["green", "blue"]

// 8.2 Optional Chaining (?.) (ES2020)
// Safely access nested object properties without worrying about null or undefined.
const user = {
  profile: {
    address: {
      street: "456 Elm St",
    },
  },
};
const userStreet = user?.profile?.address?.street;
const nonExistentStreet = user?.billing?.address?.street; // Returns undefined, no error
console.log(`  User street (optional chaining): ${userStreet}`);
console.log(`  Non-existent street (optional chaining): ${nonExistentStreet}`);

// 8.3 Nullish Coalescing Operator (??) (ES2020)
// Returns its right-hand operand when its left-hand operand is null or undefined,
// otherwise returns its left-hand operand. (Unlike || which checks for any falsy value)
const someValue = null;
const defaultValue = "Fallback Value";
const resultCoalescing = someValue ?? defaultValue; // "Fallback Value"
const resultOR = someValue || defaultValue; // "Fallback Value"

const emptyString = "";
const resultCoalescing2 = emptyString ?? defaultValue; // "" (because "" is not null/undefined)
const resultOR2 = emptyString || defaultValue; // "Fallback Value" (because "" is falsy)

console.log(`  Nullish Coalescing (null): ${resultCoalescing}`);
console.log(`  OR Operator (null): ${resultOR}`);
console.log(`  Nullish Coalescing (empty string): ${resultCoalescing2}`);
console.log(`  OR Operator (empty string): ${resultOR2}`);

// SECTION 9: MODULES (Conceptual Example)
console.log("\nSECTION 9: MODULES (Conceptual Example)");
console.log("-------------------------------------");

// In real-world projects, JavaScript code is split into multiple files (modules)
// for organization and reusability.

// file: myModule.js
// export function sayGoodbye(name) {
//     return `Goodbye, ${name}!`;
// }
// export const GREETING_MESSAGE = "See you later!";

// file: main.js
// import { sayGoodbye, GREETING_MESSAGE } from './myModule.js';
// console.log(sayGoodbye("World"));
// console.log(GREETING_MESSAGE);

console.log(
  "  (Module concepts demonstrated through comments - requires multiple files)",
);

// SECTION 10: DOM MANIPULATION (Conceptual - Browser-specific)
console.log("\nSECTION 10: DOM MANIPULATION (Conceptual - Browser-specific)");
console.log("---------------------------------------------------------");

// This section describes concepts related to interacting with an HTML page.
// These lines will ONLY work when executed in a web browser environment.

/*
// 10.1 Selecting Elements
const myElement = document.getElementById("my-id"); // By ID
const myClasses = document.getElementsByClassName("my-class"); // By Class (returns HTMLCollection)
const myTag = document.getElementsByTagName("div"); // By Tag Name (returns HTMLCollection)
const singleElement = document.querySelector(".my-selector"); // First matching element
const allElements = document.querySelectorAll(".my-selector"); // All matching elements (returns NodeList)

// 10.2 Modifying Elements
if (myElement) {
    myElement.textContent = "New text content!"; // Change text
    myElement.innerHTML = "<strong>New bold text!</strong>"; // Change HTML
    myElement.style.color = "blue"; // Change CSS style
    myElement.classList.add("highlight"); // Add a CSS class
}

// 10.3 Event Handling
const myButton = document.getElementById("my-button");
if (myButton) {
    myButton.addEventListener("click", () => {
        alert("Button clicked!");
        console.log("Button was clicked in the browser!");
    });
}

// 10.4 Creating and Appending Elements
const newDiv = document.createElement("div");
newDiv.textContent = "I'm a new div!";
document.body.appendChild(newDiv); // Add to the end of the body
*/

console.log(
  "  (DOM manipulation code is commented out as it requires an HTML document)",
);
console.log(
  "  (To run, uncomment the code and execute it in a browser's developer console)",
);

console.log("\n--- End of Demonstration ---");
