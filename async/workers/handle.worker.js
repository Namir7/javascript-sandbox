const { parentPort, workerData } = require("worker_threads");
const { blockingOperation } = require("../utils/blocking-operation");

const worker = () => {
  blockingOperation(5000);
  parentPort.postMessage({ message: workerData.message });
};

worker();
