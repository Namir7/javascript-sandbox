class EZArray extends Array {
  get first() {
    return this[0];
  }
  get last() {
    return this[this.length - 1];
  }
}

const e = new EZArray(1, 2, 3);
let f = e.map((x) => x * x);
console.log(e.last);
console.log(f.last);

class Custom {
  static get ctx() {
    return this;
  }

  static ctx2 = this;
}

// console.log(Custom.ctx);
console.log(Custom.ctx2);
