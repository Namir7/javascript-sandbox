import { Progress } from "../utils/progress.js";

export const initSetAsync = async (itemsCount = 100, propsCount = 10, acc) => {
  const set = new WeakSet();

  for (let i = 0; i < itemsCount; i++) {
    const obj = {};

    await Progress.checkAsync(i / itemsCount);

    for (let j = 0; j < propsCount; j++) {
      const key = `prop_${i}_${j}`;
      obj[key] =
        (BigInt(Number.MAX_SAFE_INTEGER) * BigInt(j)) ** BigInt((i + 1) * 2);
    }

    acc && acc.push(obj);
    set.add(obj);
  }

  return set;
};
