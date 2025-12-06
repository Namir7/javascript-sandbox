// 10 ms  ~ 150 000
// 100 ms ~ 2 000 000
// 200 ms ~ 4 000 000
// 1000 ms ~ 20 000 000
// 10000 ms ~ 200 000 000
function blockingOperation(timeout = 1000) {
  console.log("start blocking operation...");
  const start = Date.now().valueOf();
  let i = 0;

  while (true) {
    const current = Date.now().valueOf();
    const delta = current - start;

    if (delta >= timeout) {
      break;
    }

    i++;
  }

  console.log("end blocking operation...");
  return i;
}

module.exports = {
  blockingOperation,
};
