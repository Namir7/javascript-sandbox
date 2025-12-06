function main() {
  console.log("start");

  new Promise((resolve) => {
    resolve(
      new Promise((resolve) => {
        resolve(
          new Promise((resolve) => {
            resolve(true);
          }).then((value) => {
            console.log("p_1, stage 1");
            return value;
          })
        );
      }).then((value) => {
        console.log("p_1, stage 2");
        return value;
      })
    );
  }).then((value) => {
    console.log("p_1, done: ", value);
  });

  new Promise((resolve) => {
    resolve(
      new Promise((resolve) => {
        resolve(
          new Promise((resolve) => {
            resolve(true);
          }).then((value) => {
            console.log("p_2, stage 1");
            return value;
          })
        );
      }).then((value) => {
        console.log("p_2, stage 2");
        return value;
      })
    );
  }).then((value) => {
    console.log("p_2, done: ", value);
  });

  setImmediate(() => {
    console.log("from Imediate");
  });

  setTimeout(() => {
    console.log("from timeout");
  }, 0);

  console.log("end");
}

main();
