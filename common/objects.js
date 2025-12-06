"use strict";

function getPrototypeChain(obj) {
  const chain = [];
  let current = obj;

  while (current !== null) {
    chain.push(current);
    current = Object.getPrototypeOf(current);
  }

  return chain;
}

const proto = Object.create(null);
proto.x = 10;

const obj = Object.create(proto);
obj.y = 15;

obj.f = function () {
  return "";
};

// ___________________________________

let o = new Object();
let b = new Boolean();
let f = new Function();
let a = new Array();

let s = new String();
let sym = Symbol();
let re = new RegExp();

let n = new Number();
let bInt = BigInt(0);

let d = new Date();
let e = new Error();
let r = new Map();
let set = new Set();

let p = new Promise(() => {});

// ___________________________________

const obj0 = Object.create(null);
obj0.x = 10;

const obj1 = Object.create(obj0);
obj1.y = 15;

const obj2 = Object.create(obj1);
obj2.z = 20;

const obj3 = Object.create(obj2);
obj3.w = 25;

// ___________________________________

// console.log("Object.valueOf(): ", Object.valueOf());
// console.log("Object.toString(): ", Object.toString());
// console.log("Object.prototype.valueOf(): ", Object.prototype.valueOf());
// console.log("Object.prototype.toString(): ", Object.prototype.toString());

console.log(Object.getOwnPropertyNames(Array));

// console.log("properties", Object.getOwnPropertyNames(Function.prototype));

// 10 --> Number.prototype --> Object.prototype --> null
// false --> Boolean.prototype --> Object.prototype --> null

// Boolean --> Function.prototype --> Object.prototype -->  null
// Object --> Function.prototype --> Object.prototype -->  null

// const _obj = { x: 10 };
// Object.preventExtensions(_obj);
// Object.seal(_obj);
// Object.freeze(_obj);

// _obj.x = 15;
// console.log("_obj", _obj);

/*
   for (const prop in obj)
   Object.keys(obj) - возвращает только собственные перечисляемые
   Object.getOwnPropertyNames(obj) - возвращает собственные неперчисляемые
*/
