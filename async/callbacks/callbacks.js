function main() {
  console.log("start");

  const file_1 = "./data/file-1.txt";
  const file_2 = "./data/file-2.txt";

  const readFilePromisify = (path) =>
    new Promise((resolve) => fs.readFile(file_1, (err, data) => resolve(data)));

  const setTimeoutPromisify = (timeout) =>
    new Promise((resolve) => {
      const timer = setTimeout(() => resolve(timer), timeout);
    });

  fs.readFile(file_1, (err, data) => {
    console.log("cb; fs 1");

    const timer = setTimeout(() => {
      console.log("cb; timer");
      // throw new Error("err");
    }, 100);

    fs.readFile(file_2, (err, data) => {
      console.log("cb; fs 2");
    });
  });

  readFilePromisify(file_1)
    .then(() => {
      console.log("p; fs 1");

      return setTimeoutPromisify(100);
    })
    .then(() => {
      console.log("p; timer");

      readFilePromisify(file_2);
    })
    .then(() => {
      console.log("p; fs 2");
    });

  console.log("end");
}
