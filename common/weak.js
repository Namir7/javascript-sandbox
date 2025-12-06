const sleep = (timeout = 5000) =>
  new Promise((resolve) => setTimeout(() => resolve(true), timeout));

const main = async () => {
  const registry = new FinalizationRegistry((heldValue) => {
    console.log("Объект собран GC:", heldValue);
  });

  let obj = { value: 10 };
  const ref = new WeakRef(obj);
  // const another = ref;

  console.log("ref: ", ref.deref());
  // console.log("another: ", another.deref());
  obj = null;

  await sleep(0);
  // gc();

  console.log("obj after gc: ", ref.deref());
  // console.log("another after gc: ", another.deref());
};

main();
