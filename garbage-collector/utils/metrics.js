import {
  getCppHeapStatistics,
  getHeapCodeStatistics,
  getHeapSpaceStatistics,
  getHeapStatistics,
} from "v8";

export const HeapMemProfiler = (() => {
  const format = (data) => {
    const _f = (metric) =>
      `${Math.round((metric / 1024 / 1024) * 100) / 100} MB`;

    return `
[MEM HEAP] total_heap_size: ${_f(data.total_heap_size)},
[MEM HEAP] total_heap_size_executable: ${_f(data.total_heap_size_executable)},
[MEM HEAP] total_physical_size: ${_f(data.total_physical_size)},
[MEM HEAP] total_available_size: ${_f(data.total_available_size)},
[MEM HEAP] used_heap_size: ${_f(data.used_heap_size)},
[MEM HEAP] heap_size_limit: ${_f(data.heap_size_limit)},
[MEM HEAP] malloced_memory: ${_f(data.malloced_memory)},
[MEM HEAP] peak_malloced_memory: ${_f(data.peak_malloced_memory)},
[MEM HEAP] does_zap_garbage: ${data.does_zap_garbage},
[MEM HEAP] number_of_native_contexts: ${data.number_of_native_contexts},
[MEM HEAP] number_of_detached_contexts: ${data.number_of_detached_contexts},
[MEM HEAP] total_global_handles_size: ${_f(data.total_global_handles_size)},
[MEM HEAP] used_global_handles_size: ${_f(data.used_global_handles_size)},
[MEM HEAP] external_memory: ${_f(data.external_memory)}
    `;
  };

  const measure = () => format(getHeapStatistics());

  return { measure };
})();

export const HeapSpaceProfiler = ((options) => {
  const spaces = options?.include || [
    "new_space",
    "old_space",
    "read_only_space",
    "large_object_space",
    "code_space",
  ];

  const format = (data) => {
    const _f = (metric) =>
      `${Math.round((metric / 1024 / 1024) * 100) / 100} MB`;

    return `
[MEM HEAP] Spaces:
  ${data
      .filter((item) => spaces.includes(item.space_name))
      .map((item) => {
        return `
[MEM HEAP] space_name: "${item.space_name}",
[MEM HEAP] space_size: ${_f(item.space_size)},
[MEM HEAP] space_used_size: ${_f(item.space_used_size)},
[MEM HEAP] space_available_size: ${_f(item.space_available_size)},
[MEM HEAP] physical_space_size: ${_f(item.physical_space_size)}
`;
      })
      .join("")}
#########################`;
  };

  const measure = () => format(getHeapSpaceStatistics());

  return { measure };
})();

export const CodeMemProfiler = (() => {
  const format = (data) => {
    const _f = (metric) =>
      `${Math.round((metric / 1024 / 1024) * 100) / 100} MB`;

    return `
[MEM CODE] code_and_metadata_size: ${_f(data.code_and_metadata_size)}
[MEM CODE] bytecode_and_metadata_size: ${_f(data.bytecode_and_metadata_size)}
[MEM CODE] external_script_source_size: ${_f(data.external_script_source_size)}
[MEM CODE] cpu_profiler_metadata_size: ${_f(data.cpu_profiler_metadata_size)}
    `;
  };

  const measure = () => format(getHeapCodeStatistics());

  return { measure };
})();

export const CppMemProfiler = (() => {
  const format = (data) => {
    const _f = (metric) =>
      `${Math.round((metric / 1024 / 1024) * 100) / 100} MB`;

    return `
[MEM CPP] committed_size: ${_f(data.committed_size_bytes)},
[MEM CPP] resident_size: ${_f(data.resident_size_bytes)},
[MEM CPP] used_size: ${_f(data.used_size_bytes)},
[MEM CPP] space_statistics: [],
[MEM CPP] type_names: [],
[MEM CPP] detail_level: 'brief',
    `;
  };

  const measure = () => format(getCppHeapStatistics());

  return { measure };
})();

export const CommonMemProfiler = (() => {
  const format = (data) => {
    const _f = (metric) =>
      `${Math.round((metric / 1024 / 1024) * 100) / 100} MB`;

    return `
[MEM] rss: ${_f(data.rss)}
[MEM] heap_total: ${_f(data.heapTotal)}
[MEM] heap_used: ${_f(data.heapUsed)}
[MEM] external: ${_f(data.external)}
[MEM] array_buffers: ${_f(data.arrayBuffers)}
    `;
  };

  const measure = (process) => format(process.memoryUsage());

  const measured =
    (callback, process) =>
    (...args) => {
      console.log(`Mem usage before ${callback.name}: `, measure(process));
      const result = callback(...args);
      console.log(`Mem usage after ${callback.name}: `, measure(process));

      return result;
    };

  const measuredAsync =
    (callback, process) =>
    async (...args) => {
      console.log(`Mem usage before ${callback.name}: `, measure(process));
      const result = await callback(...args);
      console.log(`Mem usage after ${callback.name}: `, measure(process));

      return result;
    };

  return { measure, measured, measuredAsync };
})();

export const TimeProfiler = (() => {
  const format = (name, duration) =>
    `[TIME] ${name} time passed: ${duration.toFixed(3)} ms`;

  const measured =
    (callback) =>
    (...args) => {
      const start = performance.now();
      const result = callback(...args);
      const end = performance.now();

      console.log(format(callback.name, end - start));

      return result;
    };

  const measuredAsync =
    (callback) =>
    async (...args) => {
      const start = performance.now();
      const result = await callback(...args);
      const end = performance.now();

      console.log(format(callback.name, end - start));

      return result;
    };

  return { measured, measuredAsync };
})();
