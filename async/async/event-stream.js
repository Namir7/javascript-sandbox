const { AsyncQueue } = require("./async-queue");

async function main() {
  const queue = new AsyncQueue();
  const decoder = new TextDecoder("utf-8");

  process.stdin.on("data", (chunk) => queue.enqueue(chunk));
  process.stdin.on("end", () => queue.close());
  process.stdin.on("close", () => queue.close());

  for await (data of queue) {
    const msg = decoder.decode(data.buffer);
    console.log(msg);

    if (msg.trim() === "stop") process.stdin.destroy();
  }

  console.log("after loop");
}

main();
