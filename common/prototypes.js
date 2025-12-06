function A(value) {
  const instance = Object.create(Object.prototype);
  instance.a_value = value;
  return instance;
}
A.prototype = Object.prototype;

const _a_instance = new A(100);

function B(value) {
  const instance = Object.create(_a_instance);
  instance.b_value = value;
  return instance;
}
B[Symbol.hasInstance] = function (candidate) {
  console.log("from [Symbol.hasInstance]");

  return [_a_instance].includes(Object.getPrototypeOf(candidate));
};

const a = new A(100);
const b = new B(200);
const c = Object.create(b);

const _temp = {};

console.log(b instanceof B);
