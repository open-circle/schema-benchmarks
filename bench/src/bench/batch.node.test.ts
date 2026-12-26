import { Bench } from "tinybench";
import { describe, expect, it, vi } from "vite-plus/test";

import { addBatched, batch } from "./batch.ts";

/** A clock that only advances when the function under test is called. */
function createFakeRun(callDuration: number) {
  let time = 0;
  const run = vi.fn<() => void>(() => {
    time += callDuration;
  });
  return { run, now: () => time };
}

const createBench = () => new Bench({ iterations: 1, time: 0, warmup: false });

describe("batch", () => {
  it("should batch fast functions and report the duration of a single call", () => {
    const { run, now } = createFakeRun(0.001);
    const { fn, beforeAll } = batch(run, now);
    beforeAll();
    run.mockClear();

    const result = fn();

    expect(run).toHaveBeenCalledTimes(32);
    expect(result.overriddenDuration).toBeCloseTo(0.001);
    expect(result.overriddenIterationCost).toBeCloseTo(0.032);
  });

  it("should not batch slow functions", () => {
    const { run, now } = createFakeRun(1);
    const { fn, beforeAll } = batch(run, now);
    beforeAll();
    run.mockClear();

    expect(fn()).toEqual({ overriddenDuration: 1, overriddenIterationCost: 1 });
    expect(run).toHaveBeenCalledTimes(1);
  });
});

describe("addBatched", () => {
  it("should batch synchronous functions", async () => {
    const run = vi.fn<() => void>();
    const bench = createBench();
    addBatched(bench, "sync", run);
    const [task] = await bench.run();

    expect(task?.result.state).toBe("completed");
    expect(run.mock.calls.length).toBeGreaterThan(100);
  });

  it("should not batch asynchronous functions", async () => {
    const run = vi.fn<() => Promise<void>>(async () => {});
    const bench = createBench();
    addBatched(bench, "async", run);
    const [task] = await bench.run();

    expect(task?.result.state).toBe("completed");
    expect(run.mock.calls.length).toBeLessThan(10);
  });

  it.each([
    [
      "synchronous",
      () => {
        throw new Error("failed");
      },
    ],
    ["asynchronous", () => Promise.reject(new Error("failed"))],
  ])("should report %s errors on the task", async (_, run) => {
    const bench = createBench();
    addBatched(bench, "error", run);
    const [task] = await bench.run();

    expect(task?.result.state).toBe("errored");
  });
});
