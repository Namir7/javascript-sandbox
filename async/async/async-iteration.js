const fs = require("fs");

const sleep = (duration) =>
  new Promise((resolve) => setTimeout(resolve, duration));

async function writeFile(filename, pattern, iterations = 1000) {
  let stream = fs.createWriteStream(filename, {
    encoding: "utf-8",
    // flags: "a",
  });

  for (let i = 0; i < iterations; i++) {
    const dataStr = typeof pattern === "function" ? pattern(i) : pattern;

    stream.write(dataStr);
  }
}

async function readFile(filename, parser) {
  const stream = fs.createReadStream(filename, { encoding: "utf-8" });
  const defaultParser = {
    parse: (chunk) => {
      console.log("chunk: ", chunk);
    },
  };
  parser = parser || defaultParser;

  for await (const chunk of stream) parser.parse(chunk);
}

async function asyncIteration() {
  const arr = [0, 1, 2, 3, 4, 5];

  arr[Symbol.iterator] = function () {
    let index = 0;

    const iterator = {
      next() {
        index++;

        return {
          value: this[index],
          done: index >= this.length - 1,
        };
      },
    };
    iterator.next = iterator.next.bind(this);

    return iterator;
  };

  arr[Symbol.asyncIterator] = function () {
    let index = 0;

    const iterator = {
      next() {
        index++;

        return Promise.resolve({
          value: this[index],
          done: index >= this.length - 1,
        });
      },
    };
    iterator.next = iterator.next.bind(this);

    return iterator;
  };

  for await (const el of arr) {
    console.log("el: ", el);
  }
}

async function main() {
  console.log("start");

  const urls = [
    "https://api.github.com/users/user",
    "https://api.github.com/users/user1",
    "https://api.github.com/users/user2",
  ];

  const promises = urls.map((url) => fetch(url));

  const handle = (data) => console.log(data);

  // for (const promise of promises) {
  //   const res = await promise;
  //   handle(res);
  // }

  for await (const response of promises) {
    handle(response);
  }

  // --------------------------------------------

  // const pattern = (i) => `${i}\n`;
  // const filename = "./data/file-4.txt";
  // writeFile(filename, pattern, 1_000_000);
  // readFile(filename, parser);

  console.log("end");
}

main();
