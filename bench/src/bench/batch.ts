import type { Bench, FnOptions, FnReturnedObject } from "tinybench";

/** In milliseconds. Long enough that the timer's cost and resolution are a small part of each sample. */
const targetDuration = 0.02;
const maxBatchSize = 2 ** 20;

/**
 * Time several synchronous calls per sample, and report the mean duration of a call.
 *
 * Slow functions get a batch size of 1, so each sample is still a single call.
 */
export function batch(
  run: () => unknown,
  now: () => number,
): { fn: () => FnReturnedObject; beforeAll: () => void } {
  let batchSize = 1;
  // Results are stored here, so that V8 can't treat the calls as unused and remove them.
  const sink: { value: unknown } = { value: undefined };

  const time = (size: number) => {
    const start = now();
    for (let index = 0; index < size; index++) sink.value = run();
    return now() - start;
  };

  return {
    // Runs before the warmup and again before the measured run, when the code has been optimised.
    beforeAll() {
      batchSize = 1;
      while (batchSize < maxBatchSize) {
        // Use the fastest of several attempts, so that a pause doesn't end the search early.
        const fastest = Math.min(...Array.from({ length: 5 }, () => time(batchSize)));
        if (fastest >= targetDuration) break;
        batchSize *= 2;
      }
    },
    fn() {
      const duration = time(batchSize);
      return { overriddenDuration: duration / batchSize, overriddenIterationCost: duration };
    },
  };
}

function isSync(run: () => unknown) {
  try {
    const result = run();
    if (!(result instanceof Promise)) return true;
    // The benchmark reports any error itself.
    result.catch(() => {});
    return false;
  } catch {
    return false;
  }
}

/** Add a task to the bench, batching its calls unless it is asynchronous. */
export function addBatched(
  bench: Bench,
  name: string,
  run: () => unknown,
  options?: Omit<FnOptions, "beforeAll">,
) {
  if (!isSync(run)) return bench.add(name, run, options);
  const { fn, beforeAll } = batch(run, () => bench.now());
  return bench.add(name, fn, { ...options, beforeAll });
}
