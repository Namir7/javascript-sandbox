// const obj = {};
// obj.f = function () {
//   anotherNested();
//   return 10;

//   function anotherNested() {
//     console.log("this from another nested: ", this);
//     console.log("this from another nested: ", Object.getPrototypeOf(this));
//   }
// };

// function g() {
//   console.log("this from g: ", this);

//   return 10;
// }

// obj.f.x = 100;
// g.nested = function nested() {
//   console.log("this from nested: ", this);
// };

// // const arr = () => {
// //   console.log("this from arrow func: ", this);
// //   console.log(
// //     "this from arrow func: ",
// //     Object.getPrototypeOf(this) === Object.prototype
// //   );
// // };

// // g();
// // arr();
// // obj.f();

// const object_02 = { name: "object-prototype" };
// // const constr_02 = () => {
// //   return { name: "from-arrow-func" };
// // };

// // constr.prototype = object_02;

// // console.log(
// //   "constr: ",
// //   Object.getPrototypeOf(constr) === constr.prototype
// // );

// // function constr() {}
// // constr.prototype = null;
// // const instance = new constr();

// // console.log("constr: ", Object.getOwnPropertyNames(Object.getPrototypeOf(instance)));

// // console.log(
// //   "instance: ",
// //   Object.getOwnPropertyNames(Object.getPrototypeOf(instance))
// // );

// // function counter() {
// //   const obj = { n: 0 };

// //   return () => {
// //     obj.n = obj.n + 1;

// //     return obj.n;
// //   };
// // }

// // const c1 = counter();
// // const c2 = counter();

// // c1();
// // c1();
// // c1();

// // console.log("from c1: ", c1());
// // console.log("from c2: ", c2());

// // function constFuncs() {
// //   let i = 0;
// //   let funcs = [];

// //   for (; i < 10; i++) {
// //     funcs[i] = () => i;
// //   }

// //   return funcs;
// // }

// // const funcs = constFuncs();
// // console.log(funcs[5]());

// // const obj_03 = {
// //   value: 15,
// // };

// // const f = () => {
// //   console.log(
// //     "ctx: ",
// //     this,
// //     Object.getPrototypeOf(this),
// //     Object.getOwnPropertyNames(this)
// //   );

// //   return 10;
// // };

// // function func() {
// //   console.log(
// //     "ctx: ",
// //     this,
// //     Object.getPrototypeOf(this),
// //     Object.getOwnPropertyNames(this)
// //   );

// //   return 10;
// // }

// // func.call(obj_03);

// const obj_03 = {
//   meth: () =>
//     console.log("this: ", Object.prototype === Object.getPrototypeOf(this)),
// };

// function func() {
//   console.log("this from function: ", this);
// }

function f() {
  const obj = {
    _value: 10,

    get value() {
      return this._value;
    },

    set value(value) {
      console.log("changig value");

      this._value = value;
    },
  };

  obj._value = obj.value + 1;

  return obj;
}

const value = f();
value.value = value.value + 3;

const value2 = f();
const value3 = f();

console.log("value: ", value);
console.log("value 2: ", value2);
console.log("value 3: ", value3);
