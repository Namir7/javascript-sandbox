function asyncOperation() {
  Promise.resolve().then(() => console.log("from promise callback"));
}
