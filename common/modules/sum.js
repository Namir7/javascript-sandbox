const sleep = (timeout = 5000) =>
  new Promise((resolve) => setTimeout(() => resolve(true), timeout));

const sum = (x, y) => x + y;

console.log("from sum module");

await sleep(3000);

// some-module.js
// export default function sayHello() {
//   console.log("Hello!");
// }

// const version = "1.0";
// function bye() {
//   console.log("Bye!");
// }

// export default { version, bye }

export { sum };
