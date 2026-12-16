import { describe, it, expect } from "vitest";
import { validateCheckout } from "../validation.js";

describe("validateCheckout", () => {
  it("returns no errors for valid checkout details", () => {
    const values = {
      name: "Farah",
      mahallah: "Ali",
      pickupTime: "12:00",
    };

    expect(validateCheckout(values)).toEqual({});
  });

  it("returns errors when all fields are empty", () => {
    const values = {
      name: "",
      mahallah: "",
      pickupTime: "",
    };

    const errors = validateCheckout(values);

    expect(errors.name).toBeDefined();
    expect(errors.mahallah).toBeDefined();
    expect(errors.pickupTime).toBeDefined();
  });

  it("returns an error when pickup time is outside operating hours", () => {
    const values = {
      name: "Farah",
      mahallah: "Ali",
      pickupTime: "23:15",
    };

    const errors = validateCheckout(values);

    expect(errors.pickupTime).toMatch(/between/);
  });
});
