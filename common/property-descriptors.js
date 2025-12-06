"use strict";

const source = {
  a: 100,
  _c: 0,
  get count() {
    return this._c++;
  },
};

// console.log("descriptor: ", Object.getOwnPropertyDescriptor(obj, "a"));

Object.defineProperty(source, "a", {
  value: 50,
  writable: false,
  enumerable: false,
});

// console.log("descriptor: ", Object.getOwnPropertyDescriptor(source, "a"));

function assignDescriptors(target, ...sources) {
  const propertiesDescriptors = {};

  for (const source of sources) {
    const descriptors = Object.getOwnPropertyDescriptors(source);

    for (const [propertyName, descriptor] of Object.entries(descriptors)) {
      propertiesDescriptors[propertyName] = descriptor;
    }
  }

  const prototype = Object.getPrototypeOf(target);
  const withPrototype = Object.create(prototype);

  return Object.defineProperties(withPrototype, propertiesDescriptors);
}

Object.defineProperty(Object, "assignDescriptors", {
  writable: true,
  enumerable: false,
  configurable: true,
  value: assignDescriptors,
});

const obj = Object.assignDescriptors({}, source);

console.log("obj.a: ", obj.a);

try {
  obj.count;
  obj.count;

  console.log("obj.count: ", obj.count);

  obj.a = 101;
} catch (error) {
  console.log("got error: ", error);
}

console.log("keys: ", Object.keys(obj));
