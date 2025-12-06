const net = require("net");

function main() {
  console.log("start");

  queueMicrotask(() => {
    console.log("Из queueMicrotask()");
  });

  Promise.resolve().then(() => console.log("Promise microtask"));

  process.nextTick(() => {
    console.log("from process.nextTcik()");
  });

  const server = net.createServer((socket) => {
    console.log("Соединение установлено с клиентом установлено");
  });

  server.listen(3000, () => {
    console.log("Server started listening");
  });

  console.log("end");
}

main();
