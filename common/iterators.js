const arr = [1, 2, 3];
const obj = { a: 10, b: 15 };

// 1. Итерируемый объект
// 2. Объект итератора
// 3. Объект результата итерации на каждом шаге

/*
const iterable = {
   [Symbol.iterator]() { return new Iterator() }
}

function Iterator() {
   return {
      next() { return iterationResult }
   }
}

const iterationResult = {
   value: any
   done: boolean
}

*/

const iterator = Array.prototype[Symbol.iterator]();
const it = arr[Symbol.iterator]();

// console.log(Object.getPrototypeOf(it));

for (let result = iterator.next(); !result.done; result = iterator.next()) {
  console.log(result.value);
}

function map(iterable, f) {
  let iterator = iterable[Symbol.iterator]();
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      let v = iterator.next();

      if (v.done) {
        return v;
      } else {
        return { value: f(v.value) };
      }
    },
  };
}

// console.log("array: ", [...map([1, 2, 3, 4], (x) => x * x)]);
