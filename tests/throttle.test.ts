import { describe, expect, it } from "vitest";
import { isWithinSenderCooldown } from "../src/worker/services/throttle";

const MINUTE = 60_000;
const NOW = 1_800_000_000_000;

describe("isWithinSenderCooldown", () => {
  it("returns false when the sender has no reply history", () => {
    expect(isWithinSenderCooldown(null, NOW, 30)).toBe(false);
    expect(isWithinSenderCooldown(undefined, NOW, 30)).toBe(false);
  });

  it("returns false when the cooldown is disabled", () => {
    expect(isWithinSenderCooldown(NOW, NOW, 0)).toBe(false);
  });

  it("returns true inside the cooldown window", () => {
    expect(isWithinSenderCooldown(NOW - 29 * MINUTE, NOW, 30)).toBe(true);
    expect(isWithinSenderCooldown(NOW - 1 * MINUTE, NOW, 30)).toBe(true);
  });

  it("returns false once the cooldown has expired", () => {
    expect(isWithinSenderCooldown(NOW - 30 * MINUTE, NOW, 30)).toBe(false);
    expect(isWithinSenderCooldown(NOW - 31 * MINUTE, NOW, 30)).toBe(false);
  });
});
