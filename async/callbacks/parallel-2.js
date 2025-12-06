function runParallel(tasks, done) {
  const results = [];
  let remaining = tasks.length;

  if (remaining === 0) return done(null, results);

  tasks.forEach((task, index) => {
    task((result) => {
      results[index] = result;
      remaining--;
      if (remaining === 0) done(results);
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
    }, 2000);

  const op_2 = (callback) =>
    setTimeout(() => {
      console.log("from p_2");
      callback(2);
    }, 300);

  runParallel([op_0, op_2, op_1], (data) => {
    console.log("data: ", data);
  });

  console.log("end");
}

main();
