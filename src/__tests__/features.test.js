import { describe, it, expect } from "vitest";
import { sortMenuItems } from "../features";

const menuItems = [
  { name: "Burger", price: 12, popularity: 4.2 },
  { name: "Nasi Ayam", price: 7, popularity: 4.8 },
  { name: "Fries", price: 5, popularity: 3.9 },
];

describe("sortMenuItems", () => {
  it("sorts by price from lowest to highest", () => {
    const result = sortMenuItems(menuItems, "price-asc");

    expect(result.map((item) => item.name)).toEqual([
      "Fries",
      "Nasi Ayam",
      "Burger",
    ]);
  });

  it("sorts by popularity from highest to lowest", () => {
    const result = sortMenuItems(menuItems, "popularity");

    expect(result.map((item) => item.name)).toEqual([
      "Nasi Ayam",
      "Burger",
      "Fries",
    ]);
  });

  it("does not modify the original array", () => {
    const original = [...menuItems];

    sortMenuItems(menuItems, "price-asc");

    expect(menuItems).toEqual(original);
  });

  it("handles an empty array", () => {
    expect(sortMenuItems([], "price-asc")).toEqual([]);
  });

  it("keeps the original order for default sorting", () => {
    expect(sortMenuItems(menuItems, "default")).toEqual(menuItems);
  });
});
