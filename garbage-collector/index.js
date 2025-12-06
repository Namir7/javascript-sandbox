import { allocMem } from "./scripts/allocate-mem.js";
import { initSetAsync } from "./scripts/init-set-async.js";
import { sleep } from "./utils/common.js";
import { GC } from "./utils/garbage-collector.js";
import {
  CodeMemProfiler,
  CommonMemProfiler,
  TimeProfiler,
} from "./utils/metrics.js";
import { Progress } from "./utils/progress.js";

const main = async () => {
  console.log("[EXEC] Start script. PID: ", process.pid);

  const progressEndpoints = [
    ...Array.from({ length: 10 }, (_, i) => i / 10),
    0.99,
  ];

  const [start, stop] = [
    () => {
      Progress.registerAsync(progressEndpoints, async () => {
        await sleep(0);
        console.log(CommonMemProfiler.measure(process));
        // console.log(HeapSpaceProfiler.measure());
      });
    },
    () => Progress.deregister(),
  ];

  const run = () => TimeProfiler.measuredAsync(initSetAsync)(1000, 50);
  GC.listen();

  const iterations = 1;
  const sets = [];

  for (let i = 0; i <= iterations - 1; i++) {
    console.log(`[EXEC] Start ${i} iteration. Total: ${iterations}`);
    start();

    const set = await run();
    sets.push(set);
    stop();
    await sleep(3000);
  }

  await sleep(5000);
  console.log("[EXEC] exit");
};

const main1 = async () => {
  console.log("[EXEC] Start script. PID: ", process.pid);

  const progressEndpoints = [
    ...Array.from({ length: 10 }, (_, i) => i / 10),
    0.99,
  ];

  const [start, stop] = [
    () => {
      Progress.register(progressEndpoints, () => {
        // await sleep(0);
        console.log(CommonMemProfiler.measure(process));
      });
    },
    () => Progress.deregister(),
  ];

  const run = () => TimeProfiler.measured(allocMem)(1024);
  // GC.listen();

  const iterations = 1000;
  // const iterations = 1;

  const allocated = [];

  for (let i = 0; i <= iterations - 1; i++) {
    console.log(`[EXEC] Start ${i} iteration. Total: ${iterations}`);
    start();
    const data = run();
    allocated.push(data);
    stop();
    await sleep(3000);
  }

  await sleep(5000);
};

main1();
