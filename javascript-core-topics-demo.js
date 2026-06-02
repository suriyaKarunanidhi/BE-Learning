// JavaScript core topics in one runnable file with console output.

console.log("=== 1) Variables ===");
var oldWay = "var (function-scoped)";
let mutableValue = 10;
const fixedValue = 20;
mutableValue += 5;
console.log("oldWay:", oldWay);
console.log("mutableValue:", mutableValue);
console.log("fixedValue:", fixedValue);

console.log("\n=== 2) Data Types ===");
const str = "hello";
const num = 42;
const big = 9007199254740993n;
const bool = true;
const undef = undefined;
const nil = null;
const sym = Symbol("id");
const obj = { key: "value" };
const arr = [1, 2, 3];
console.log(typeof str, str);
console.log(typeof num, num);
console.log(typeof big, big);
console.log(typeof bool, bool);
console.log(typeof undef, undef);
console.log(typeof nil, nil, "(null is a historical JS quirk)");
console.log(typeof sym, sym.toString());
console.log(typeof obj, obj);
console.log(Array.isArray(arr), arr);

console.log("\n=== 3) Functions ===");
function add(a, b) {
  return a + b;
}
const multiply = function (a, b) {
  return a * b;
};
const subtract = (a, b) => a - b;
console.log("add(2, 3):", add(2, 3));
console.log("multiply(2, 3):", multiply(2, 3));
console.log("subtract(5, 2):", subtract(5, 2));

console.log("\n=== 4) Closures ===");
function makeCounter(label) {
  let count = 0;
  return function () {
    count += 1;
    console.log(label + " count:", count);
    return count;
  };
}
const clicks = makeCounter("clicks");
clicks();
clicks();

console.log("\n=== 5) Promises ===");
function fakeApi(shouldResolve) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve("Promise resolved with data");
      } else {
        reject(new Error("Promise rejected with error"));
      }
    }, 200);
  });
}

console.log("\n=== 6) Async/Await ===");
async function runAsyncExamples() {
  try {
    const data = await fakeApi(true);
    console.log("await success:", data);
  } catch (err) {
    console.log("await error:", err.message);
  }

  try {
    await fakeApi(false);
  } catch (err) {
    console.log("await handled rejection:", err.message);
  }
}

fakeApi(true)
  .then((msg) => console.log("then:", msg))
  .catch((err) => console.log("catch:", err.message));

fakeApi(false)
  .then((msg) => console.log("then:", msg))
  .catch((err) => console.log("catch:", err.message));

console.log("\n=== 7) Event Loop ===");
console.log("sync A");
setTimeout(() => console.log("macrotask: setTimeout callback"), 0);
Promise.resolve().then(() => console.log("microtask: Promise.then callback"));
console.log("sync B");

console.log("\n=== 8) Prototype Chain ===");
const animal = {
  speak() {
    return "generic sound";
  },
};
const dog = Object.create(animal);
dog.bark = function () {
  return "woof";
};
console.log("dog.bark():", dog.bark());
console.log("dog.speak() from prototype:", dog.speak());
console.log("animal is prototype of dog:", Object.getPrototypeOf(dog) === animal);

console.log("\n=== 9) ES6+ Features ===");
const baseNumbers = [1, 2, 3];
const expandedNumbers = [...baseNumbers, 4, 5];
console.log("spread array:", expandedNumbers);

const baseUser = { name: "Sam" };
const updatedUser = { ...baseUser, age: 30 };
console.log("spread object:", updatedUser);

const point = { x: 10, y: 20 };
const { x, y } = point;
console.log("object destructuring:", x, y);

const rgb = [255, 128, 64];
const [red, green, blue] = rgb;
console.log("array destructuring:", red, green, blue);

const mathModule = {
  add: (a, b) => a + b,
  sub: (a, b) => a - b,
};
const { add: addFromModule, sub: subFromModule } = mathModule;
console.log("modules style call add:", addFromModule(7, 5));
console.log("modules style call sub:", subFromModule(7, 5));

runAsyncExamples().then(() => {
  console.log("\nAll async examples finished.");
});
