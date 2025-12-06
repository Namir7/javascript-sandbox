const sleep = (timeout = 1000) =>
  new Promise((resolve) => setTimeout(resolve, timeout));

function clock(interval, max = Infinity) {
  function until(time) {
    return new Promise((resolve) => setTimeout(resolve, time - Date.now()));
  }

  return {
    startTime: Date.now(),
    count: 1,
    async next() {
      if (this.count > max) {
        return { done: true };
      }

      const targetTime = this.startTime + this.count * interval;

      await until(targetTime);

      return {
        value: { count: this.count++, targetTime },
      };
    },
    [Symbol.asyncIterator]() {
      return this;
    },
  };
}

async function* clockGen(interval, max = Infinity) {
  for (let count = 0; count <= max; count++) {
    await sleep(interval);
    yield { count, targetTime: Date.now() };
  }
}

function analytics(data) {
  const format = (arr, label) => `
${label}:
${arr.map((value, index) => `\t${index}. ${value}\n`).join("")}`;

  const now_delta = [];
  const timer_delta = [];
  const now_timer_delta = [];

  for (let i = 0; i < data.length; i++) {
    now_delta.push((data[i]?.now || 0) - (data[i - 1]?.now || 0));
    // ---
    timer_delta.push((data[i]?.timer || 0) - (data[i - 1]?.timer || 0));
    //  ---
    now_timer_delta.push((data[i]?.now || 0) - (data[i]?.timer || 0));
  }

  const result_0 = format(now_delta, "Now difference");
  const result_1 = format(timer_delta, "Timer difference");
  const result_2 = format(now_timer_delta, "Now - timer");

  console.log(result_0);
  console.log(result_1);
  console.log(result_2);
}

function main() {
  const interval = clock(2000, 5);
  const interval_2 = clockGen(2000, 5);

  // (async () => {
  //   for await (const iteration of interval_2) {
  //     console.log("count: ", iteration);
  //   }
  // })();

  // const p_gen_0 = interval_2.next();
  // const p_gen_1 = interval_2.next();
  // const p_gen_2 = interval_2.next();

  // p_gen_0.then((value) => console.log("[generator] value: ", value));
  // p_gen_1.then((value) => console.log("[generator] value: ", value));
  // p_gen_2.then((value) => console.log("[generator] value: ", value));

  const p_iter_0 = interval.next();
  const p_iter_1 = interval.next();
  const p_iter_2 = interval.next();

  p_iter_0.then((value) => console.log("[iterator] value: ", value));
  p_iter_1.then((value) => console.log("[iterator] value: ", value));
  p_iter_2.then((value) => console.log("[iterator] value: ", value));

  // for (let i = 0; i < 3; i++) {
  //   const value = interval.next();
  //   console.log("[iterator] value: ", value);
  // }

  // for (let i = 0; i < 3; i++) {
  //   const value = interval_2.next();
  //   console.log("[generator] value: ", value);
  // }
}

main();
