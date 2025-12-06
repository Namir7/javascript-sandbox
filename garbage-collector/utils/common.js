import { EventEmitter } from 'events'

export const sleep = (timeout = 5000) =>
  new Promise((resolve) => setTimeout(() => resolve(true), timeout));

export const compose =
  (f, g) =>
  (...args) =>
    f(g(...args));

export const once = () => {
  let isInitialized = false;

  return {
    value: null,
    init(startValue) {
      if (isInitialized) {
        throw new Error(`Once value already has been defined: ${startValue}`);
      }

      this.value = startValue;
      isInitialized = true;
    },
    refresh() {
      this.value = null;
      isInitialized = false;
    },
  };
};

export const useDefault = (value, _default) =>
  value === undefined ? _default : value;

export const Sets = (() => {
  const getElementByIndex = (set, index) => {
    if (index === undefined) throw new TypeError("index not defined");
    if (index > set.size - 1) return null;

    let i = 0;

    for (const el of set) {
      if (index === i) return el;
      i++;
    }

    return null;
  };

  return { getElementByIndex };
})();

export class EventEmitter2 extends EventEmitter {
  async emitAsync(event, ...args) {
    const listeners = this.listeners(event);
    await Promise.all(listeners.map((fn) => fn(...args)));
  }
}
