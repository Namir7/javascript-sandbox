const { Worker } = require("worker_threads");

function main() {
  const timeout = 60_000;
  const path = "./workers/blocking.worker.js";

  for (let i = 0; i < 4; i++) {
    const worker = new Worker(path, {
      workerData: { timeout },
    });

    worker.on("message", (msg) =>
      console.log(
        `Got result ${JSON.stringify(msg)} from worker #${worker.threadId}`
      )
    );
  }
}

main();
