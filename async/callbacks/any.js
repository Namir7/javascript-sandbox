function any(tasks, done) {
  let finished = false;

  tasks.forEach((task) => {
    task((err, result) => {
      if (!finished && !err) {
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
      callback(Error('_err'), 0);
    }, 100);

  const op_1 = (callback) =>
    setTimeout(() => {
      console.log("from p_1");
      callback(null, 1);
    }, 200);

  const op_2 = (callback) =>
    setTimeout(() => {
      console.log("from p_2");
      callback(null, 2);
    }, 300);

  any([op_0, op_2, op_1], (data) => {
    console.log("data: ", data);
  });

  console.log("end");
}

main();
