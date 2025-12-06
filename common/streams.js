const main = async () => {
  const readable = new ReadableStream({
    start(controller) {
      controller.enqueue("First");
      controller.enqueue("Second");
      controller.close();
    },
  });

  const reader = readable.getReader();
  let result;
  while (!(result = await reader.read()).done) {
    console.log("Read:", result.value);
  }
};

main();
