import { once, useDefault } from "./common.js";
import { EventEmitter2 } from "./common.js";

class ProgressState {
  #value = null;

  constructor(endpoints) {
    this.#value = [...endpoints];
  }

  get isLast() {
    return this.#value.length === 1;
  }

  get current() {
    return this.#value[0];
  }

  get next() {
    return this.#value[1];
  }

  step() {
    this.#value.shift();
  }
}

export const Progress = (() => {
  let state = once(null); // ProgressState
  let emitter = once(null); // EventEmitter

  const check = (work) => {
    const isMediumPassed =
      work >= state.value.current && work < state.value.next;
    const isLastPassed = state.value.isLast && work >= state.value.current;

    if (isMediumPassed || isLastPassed) {
      emitter.value.emit("next");
    }
  };

  const checkAsync = async (work) => {
    const isMediumPassed =
      work >= state.value.current && work < state.value.next;
    const isLastPassed = state.value.isLast && work >= state.value.current;

    if (isMediumPassed || isLastPassed) {
      await emitter.value.emitAsync("next");
    }
  };

  const register = (endpoints, resolver, options) => {
    state.init(new ProgressState(endpoints));
    emitter.init(new EventEmitter2());

    resolver = useDefault(resolver, () => {});
    const log = useDefault(options?.log, true);

    emitter.value.on("next", () => {
      log && console.log(`\n[EXEC] progress ${state.value.current * 100}% ...`);

      resolver();
      state.value.step();
    });
  };

  const registerAsync = (endpoints, resolver, options) => {
    state.init(new ProgressState(endpoints));
    emitter.init(new EventEmitter2());

    resolver = useDefault(resolver, async () => {});
    const log = useDefault(options?.log, true);

    emitter.value.on("next", async () => {
      log && console.log(`\n[EXEC] progress ${state.value.current * 100}% ...`);

      await resolver();
      state.value.step();
    });
  };

  const deregister = () => {
    state.refresh();

    emitter.value.removeAllListeners();
    emitter.refresh();
  };

  return { check, checkAsync, register, registerAsync, deregister };
})();
