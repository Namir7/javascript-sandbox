const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("data", () => console.log("listener called"));

setTimeout(() => {
  console.log("timer fired");
  emitter.emit("data"); // вызов внутри event loop
}, 0);

console.log("sync end");
