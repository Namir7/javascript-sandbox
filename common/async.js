const { EventEmitter } = require("events");

console.log("start");
const emitter = new EventEmitter();

function someFuncion() {
  setTimeout(function callback() {
    console.log("ВНУТРИ ТАЙМАУТА");
  }, 3000);

  console.log("ВНУТРИ SOME_FUNCTION");
}

emitter.addListener("event", () => {
  console.log('получен "event"');
  
});
emitter.emit('event')

someFuncion();

console.log("end");

/*
Думультиплексор событий - epoll
Цикл событий
Очередь событий


     Stack        Event loop        Event queue
|            |                  |                 |   
|            |                  |                 |
|            |                  |                 |
|            |                  |                 |
|            |                  |                 |
|            |                  |                 |
|            |                  |                 |
|            |                  |                 |
|            |                  |                 |
|            |                  |                 |
|            |                  |                 |
|            |                  |                 |
*/