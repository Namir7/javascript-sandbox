const { parentPort, workerData } = require("worker_threads");
const { blockingOperation } = require("../utils/blocking-operation");

const worker = () => {
  const iterations = blockingOperation(workerData.timeout);

  parentPort.postMessage({ iterations });
};

worker();
