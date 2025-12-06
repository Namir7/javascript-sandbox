import { PerformanceObserver } from "perf_hooks";

export const GC = (() => {
  const gcTypes = {
    1: "Scavenge (молодое поколение)",
    2: "Mark-Sweep / Compact (старое поколение)",
    4: "Incremental / Weak-Callbacks",
  };

  const listen = () => {
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        const kind =
          gcTypes[entry.detail.kind] || `Unknown(${entry.detail.kind})`;

        console.log(
          `[GC] Тип: ${kind}, Длительность: ${entry.duration.toFixed(2)}ms`
        );
      });
    });

    observer.observe({ entryTypes: ["gc"] });
    // observer.observe({ entryTypes: ["gc"], buffered: true });
  };

  return { listen };
})();
