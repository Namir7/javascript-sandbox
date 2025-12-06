function doSomething(signal) {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      resolve("Готово!");
    }, 3000);

    signal.addEventListener("abort", () => {
      clearTimeout(timeout);
      reject(new Error("Операция отменена"));
    });
  });
}

const controller = new AbortController();
doSomething(controller.signal).then(console.log).catch(console.error);

setTimeout(() => {
  controller.abort();
}, 1000);
