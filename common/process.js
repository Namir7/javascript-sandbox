import process from "process";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const main = async () => {
  console.log("start script");

  process.abort();

  console.log("end script");
};
main();
