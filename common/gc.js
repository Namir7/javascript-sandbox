function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const main = async () => {
  const registry = new FinalizationRegistry((heldValue) => {
    console.log(`Объект с меткой "${heldValue}" был удалён`);
  });

  let obj = { name: "example" };

  // Регистрируем объект с меткой 'example-object'
  registry.register(obj, "example-object");

  obj = null; // удаляем ссылку

  globalThis.gc()

  await sleep(5000);
};

main()
