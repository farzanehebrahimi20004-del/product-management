export function sortProducts(products, sortOrder) {
  return [...products].sort((a, b) => {
    if (sortOrder === "low-high") {
      return a.price - b.price;
    }

    if (sortOrder === "high-low") {
      return b.price - a.price;
    }

    if (sortOrder === "name-a-z") {
      return a.name.localeCompare(b.name);
    }

    if (sortOrder === "name-z-a") {
      return b.name.localeCompare(a.name);
    }

    return 0;
  });
}