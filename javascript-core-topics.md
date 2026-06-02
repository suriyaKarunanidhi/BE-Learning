# JavaScript Core Topics

This document covers:
- Variables
- Data Types
- Functions
- Closures
- Promises
- Async/Await
- Event Loop
- Prototype Chain
- ES6+ Features (spread, destructuring, modules)

## 1. Variables

JavaScript has 3 main ways to declare variables:

- `var`: function-scoped, can be redeclared, hoisted with `undefined`.
- `let`: block-scoped, can be reassigned, cannot be redeclared in the same scope.
- `const`: block-scoped, cannot be reassigned.

```js
var a = 10;
let b = 20;
const c = 30;
```

Notes:
- Prefer `const` by default.
- Use `let` when reassignment is needed.
- Avoid `var` in modern code.

## 2. Data Types

### Primitive types
- `string`
- `number`
- `bigint`
- `boolean`
- `undefined`
- `symbol`
- `null`

### Non-primitive type
- `object` (includes arrays, functions, dates, etc.)

```js
const name = "Alex";      // string
const age = 25;            // number
const isActive = true;     // boolean
const score = null;        // null
let x;                     // undefined
const arr = [1, 2, 3];     // object (array)
const user = { id: 1 };    // object
```

## 3. Functions

Functions are reusable blocks of code.

### Function declaration
```js
function add(a, b) {
  return a + b;
}
```

### Function expression
```js
const multiply = function (a, b) {
  return a * b;
};
```

### Arrow function
```js
const subtract = (a, b) => a - b;
```

## 4. Closures

A closure happens when a function remembers variables from its outer scope even after that outer function has finished executing.

```js
function counter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}

const inc = counter();
console.log(inc()); // 1
console.log(inc()); // 2
```

Use cases:
- Data privacy
- Function factories
- Event handlers with preserved state

## 5. Promises

A Promise represents a future result of an asynchronous operation.

States:
- `pending`
- `fulfilled`
- `rejected`

```js
const fetchData = new Promise((resolve, reject) => {
  const ok = true;
  if (ok) resolve("Data loaded");
  else reject("Error loading data");
});

fetchData
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

## 6. Async/Await

`async/await` is syntax built on top of Promises for cleaner asynchronous code.

```js
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function run() {
  console.log("Start");
  await wait(1000);
  console.log("Done after 1 second");
}

run();
```

Error handling:

```js
async function load() {
  try {
    const result = await Promise.resolve("Success");
    console.log(result);
  } catch (err) {
    console.error(err);
  }
}
```

## 7. Event Loop

JavaScript is single-threaded, but it can handle asynchronous tasks using:
- Call Stack
- Web APIs / Node APIs
- Task Queue (macrotasks)
- Microtask Queue (Promises)
- Event Loop

Order rule:
1. Run synchronous code
2. Run all microtasks
3. Run one macrotask
4. Repeat

```js
console.log("A");

setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));

console.log("D");
```

Output:
- A
- D
- C
- B

## 8. Prototype Chain

JavaScript uses prototypes for inheritance.

Each object can have an internal link to another object (its prototype).
When a property is not found on the object, JavaScript checks the prototype chain.

```js
const animal = {
  speak() {
    return "Sound";
  },
};

const dog = Object.create(animal);
dog.bark = function () {
  return "Woof";
};

console.log(dog.bark());  // Woof
console.log(dog.speak()); // Sound (from prototype)
```

## 9. ES6+ Features

### Spread operator (`...`)

Copy/merge arrays or objects:

```js
const a = [1, 2];
const b = [...a, 3, 4];

const user = { name: "Sam" };
const updated = { ...user, age: 30 };
```

### Destructuring

Extract values from arrays/objects:

```js
const point = { x: 10, y: 20 };
const { x, y } = point;

const nums = [100, 200];
const [first, second] = nums;
```

### Modules

Split code into reusable files.

`math.js`
```js
export function add(a, b) {
  return a + b;
}
```

`app.js`
```js
import { add } from "./math.js";
console.log(add(2, 3));
```

## Quick Summary

- Use `let` and `const` for modern variable declarations.
- Know primitive vs object types.
- Closures keep access to outer variables.
- Promises and `async/await` handle async workflows.
- Event loop controls execution order of sync and async tasks.
- Prototype chain powers inheritance in JavaScript.
- ES6+ features improve readability and modularity.
