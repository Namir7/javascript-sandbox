// const modules = {};

// const require = function (name) {
//   return modules[name];
// };

// modules["stats.js"] = (function () {
//   const exports = {};

//   const sum = (x, y) => x + y;
//   const squre = (x) => x * x;

//   exports.mean = function (data) {};
//   exports.stddev = function (data) {};

//   return exports;
// })();

console.log(Object.getPrototypeOf(module).constructor);
