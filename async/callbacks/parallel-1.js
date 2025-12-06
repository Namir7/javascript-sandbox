function initParallel() {
  let acc;
  let count;
  let done;

  function onFullfilled(value, index) {
    acc[index] = value;
    count--;
    if (count === 0) done(acc);
  }

  function runParalell(asyncOperations, callback) {
    acc = Array(asyncOperations.length);
    count = asyncOperations.length;
    done = callback;

    for (const op of asyncOperations) op();
  }

  return [runParalell, onFullfilled];
}

function main() {
  console.log("start");

  const [runParallel, fullfilled] = initParallel();

  const op_0 = () =>
    setTimeout(() => {
      console.log("from p_0");
      fullfilled(0, 0);
    }, 100);

  const op_1 = () =>
    setTimeout(() => {
      console.log("from p_1");
      fullfilled(1, 1);
    }, 2000);

  const op_2 = () =>
    setTimeout(() => {
      console.log("from p_2");
      fullfilled(2, 2);
    }, 300);

  runParallel([op_0, op_1, op_2], (data) => {
    console.log("data: ", data);
  });

  console.log("end");
}

main();
