function any(tasks, done) {
  let finished = false;

  tasks.forEach((task) => {
    task((result) => {
      if (!finished) {
        done(result);
        finished = true;
      }
    });
  });
}

function main() {
  console.log("start");

  const op_0 = (callback) =>
    setTimeout(() => {
      console.log("from p_0");
      callback(0);
    }, 100);

  const op_1 = (callback) =>
    setTimeout(() => {
      console.log("from p_1");
      callback(1);
    }, 200);

  const op_2 = (callback) =>
    setTimeout(() => {
      console.log("from p_2");
      callback(2);
    }, 300);

  any([op_0, op_2, op_1], (data) => {
    console.log("data: ", data);
  });

  console.log("end");
}

main();
