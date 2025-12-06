function* oneDigitPrimes() {
  yield 2;
  yield 3;
  yield 5;
  yield 7;
}

const primes = oneDigitPrimes();

// Genrator --> ... --> Iterator

const generatorFunc = function* () {};

const generator = generatorFunc();
const generatorParent = Object.getPrototypeOf(generator);
const generatorGrandParent = Object.getPrototypeOf(generatorParent);
const generatorAncestor = Object.getPrototypeOf(generatorGrandParent);
const generatorDeepAncestorFirst = Object.getPrototypeOf(generatorAncestor);

// console.log("generator: ", generator, Object.getOwnPropertyNames(generator));
// console.log("generatorParent: ", generatorParent, Object.getOwnPropertyNames(generatorParent));
// console.log("generatorGrandParent: ", generatorGrandParent, Object.getOwnPropertyNames(generatorGrandParent));

function* fibonacchiSequence() {
  console.log("from fibonachi func");

  let x = 0,
    y = 1;

  for (;;) {
    console.log("before yield");
    yield y;
    console.log("after yield");
    [x, y] = [y, x + y];
  }
}

function* custom() {
  const value = yield 1;
  console.log("got value: ", value);

  try {
    yield 2;
  } catch (error) {
    console.log("got error: ", error);
  }
  yield 3;
  yield 4;
}

const gen = custom();

// console.log("result: ", gen.next(10));
// console.log("result: ", gen.next(15));
// console.log("result: ", gen.throw("__error__"));

function* earlyReturn(param) {
  yield 0;
  yield ;
  // return "hello";
  yield 2;
}

const generator_0 = earlyReturn();

console.log(generator_0.next());
console.log(generator_0.next());
console.log(generator_0.next());
console.log(generator_0.next());
