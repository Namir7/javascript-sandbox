class Range {
  get [Symbol.toStringTag]() {
    return "Range";
  }
}

const range = new Range();
const msg = Object.prototype.toString.call(range);
console.log(msg);

