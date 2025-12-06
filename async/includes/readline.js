const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// асинхронный метод
rl.question("Введите ваше имя: ", (answer) => {
  console.log(`Привет, ${answer}`);
});
