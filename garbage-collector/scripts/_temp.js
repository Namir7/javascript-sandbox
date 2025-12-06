const initSet = (itemsCount = 100, propsCount = 10) => {
  const set = new WeakSet();

  for (let i = 0; i < itemsCount; i++) {
    const obj = {};

    for (let j = 0; j < propsCount; j++) {
      const key = `prop_${i}_${j}`;
      obj[key] =
        (BigInt(Number.MAX_SAFE_INTEGER) * BigInt(j)) ** BigInt((i + 1) * 2);
    }

    set.add(obj);
  }

  return set;
};

initSet();
