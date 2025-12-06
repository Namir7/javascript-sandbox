function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function f(int) {
  console.log("log from f: ", int);

  g(int * 10);

  return 0;
}

function g(int) {
  console.log("log from g: ", int);

  const summed = y(int);

  return summed;
}

function y(int) {
  const summed = int + 100;

  console.log("log from function y", summed);

  return summed;
}

async function main() {
  for (let i = 0; i <= 4; i++) {
    f(i);
    await sleep(1000);
  }

  await sleep(5000);
}

main();
