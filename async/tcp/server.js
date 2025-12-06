const { Worker } = require("worker_threads");
const net = require("net");
const { transform } = require("../utils/transform-str");
const { blockingOperation } = require("../utils/blocking-operation");
const { readFile } = require("../utils/read-file");

function main() {
  const decoder = new TextDecoder("utf-8");
  const encoder = new TextEncoder("utf-8");

  const FILE_1_PATH = "./data/file-1.txt";
  const FILE_2_PATH = "./data/file-2.txt";

  const server = net.createServer((socket) => {
    console.log("Соединение установлено");

    socket.on("data", (data) => {
      console.log("Получено от клиента:", data.toString().trim());

      switch (data.toString().trim()) {
        case "first": {
          console.log("читаем файл 1");

          readFile(FILE_1_PATH, (data) => {
            const transformed = transform(data.buffer, encoder, {
              postfix: "__",
            });

            const workerPath = "./workers/handle.worker.js";

            new Worker(workerPath, {
              workerData: {
                message: `Файл 1: ${decoder.decode(transformed)}\n`,
              },
            }).on("message", (msg) => {
              socket.write(msg.message);
            });
          });
          break;
        }

        case "second":
          readFile(FILE_2_PATH, (data) => {
            const transformed = transform(data.buffer, encoder, {
              postfix: "_ hello _",
            });

            socket.write(`Файл 2: ${decoder.decode(transformed)}\n`);
          });
          break;

        default:
          socket.write(`Ты отправил: ${data.toString()}\n`);
          break;
      }
    });

    socket.on("end", () => {
      console.log("Клиент отключился");
    });
  });

  const PORT = 3000;

  server.listen(PORT, () => {
    console.log(`TCP сервер запущен на порту ${PORT}`);
  });
}

main();
