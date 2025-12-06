const fs = require("fs");

function readFile(path, callback) {
  fs.readFile("./data/file-1.txt", (err, data) => {
    if (err) {
      console.error("Ошибка чтения файла:", err);
      return;
    }

    callback(data);
  });
}

module.exports = {
  readFile,
};
