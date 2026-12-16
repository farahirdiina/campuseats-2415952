export function sortMenuItems(items, sortBy = "default") {
  const sortedItems = [...items];

  if (sortBy === "price-asc") {
    return sortedItems.sort((a, b) => a.price - b.price);
  }

  if (sortBy === "price-desc") {
    return sortedItems.sort((a, b) => b.price - a.price);
  }

  if (sortBy === "popularity") {
    return sortedItems.sort((a, b) => b.popularity - a.popularity);
  }

  return sortedItems;
}
