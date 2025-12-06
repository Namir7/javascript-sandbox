console.log("before starting");
console.log("PID: ", process.pid);

const startMark = new Date().valueOf();

const sleep = (timeout = 5000) =>
  new Promise((resolve) => setTimeout(() => resolve(true), timeout));

const getSetElementByIndex = (set, index) => {
  if (index === undefined) throw new TypeError("index not defined");
  if (index > set.size - 1) return null;

  let i = 0;

  for (const el of set) {
    if (index === i) return el;
    i++;
  }

  return null;
};

const set = new Set();

for (let i = 0; i < 1000; i++) {
  const obj = {};
  for (let j = 0; j < 100; j++) {
    const key = `prop_${i}_${j}`;
    obj[key] =
      (BigInt(Number.MAX_SAFE_INTEGER) * BigInt(j)) ** BigInt((i + 1) * 2);
  }

  set.add(obj);
}

const endMark = new Date().valueOf();
const time = endMark - startMark;

// const first = getSetElementByIndex(set, 0);

console.log("after computed");
console.log(`time passed: ${time / 1000} s`);

console.log(first);

await sleep(5000);

console.log("after timer", set);
