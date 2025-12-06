const timers = require("node:timers");
const timers_p = require("node:timers/promises");

const fs = require("fs");
const fs_p = require("fs/promises");

// ------------------------------------------------------------------------------

const file_1_path = "./data/file-1.txt";
const file_2_path = "./data/file-2.txt";

async function runAsync() {
  console.log("[RUN_ASYNC] start");

  const file_1 = await fs_p.readFile(file_1_path);
  console.log("[RUN_ASYNC] file 1: ", file_1);

  const timer = await timers_p.setTimeout(1000, 1);
  console.log("[RUN_ASYNC] timer: ", timer);

  const file_2 = await fs_p.readFile(file_2_path, { encoding: "utf-8" });

  console.log("[RUN_ASYNC] file 2: ", file_2);
  console.log("[RUN_ASYNC] end");
  return "run_async";
}

function runPromise() {
  return new Promise((resolve) => {
    console.log("[RUN_PROMISE] start");

    resolve(
      fs_p
        .readFile(file_1_path)
        .then((file_1) => {
          console.log("[RUN_PROMISE] file 1: ", file_1);

          return timers_p.setTimeout(1000, 2);
        })
        .then((timer) => {
          console.log("[RUN_PROMISE] timer: ", timer);

          return fs_p.readFile(file_2_path, { encoding: "utf-8" });
        })
        .then((file_2) => {
          console.log("[RUN_PROMISE] file 2: ", file_2);
          console.log("[RUN_PROMISE] end");
          return "run_promise";
        })
    );
  });
}

function runCallback(callback) {
  console.log("[RUN_CALLBACK] start");

  fs.readFile(file_1_path, { encoding: "utf-8" }, (_, file_1) => {
    console.log("[RUN_CALLBACK] file 1: ", file_1);

    const timer = timers.setTimeout(() => {
      console.log("[RUN_CALLBACK] timer: ", timer);

      return fs.readFile(file_2_path, { encoding: "utf-8" }, (_, file_2) => {
        console.log("[RUN_CALLBACK] file 2: ", file_2);

        console.log("[RUN_CALLBACK] end");

        callback("run_callback");
      });
    }, 1000);
  });
}

function main() {
  console.log("start");

  runAsync().then((result) => console.log(result));
  runPromise().then((result) => console.log(result));
  runCallback((result) => console.log(result));

  console.log("end");
}

main();
