"use strict";

const proto = { oldValue: 10 };
const obj = Object.create(proto);
obj._value = 5;

Object.defineProperty(obj, "value2", {
  get() {
    return this._value;
  },
  set(value) {
    this._value = value;
  },
  enumerable: true,
  configurable: true,
});

Object.preventExtensions(obj);

try {
  proto.oldValue2 = 25;

  obj.value2 = 100;
  console.log('value 2: ', obj.value2);
  

  obj.value = 15;
} catch (error) {
  console.log("catched error: ", error);
}

console.log(obj.oldValue);
console.log(obj.value);
console.log(obj.oldValue2);
