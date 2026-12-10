"use strict";

console.log("=== Part B: Array Methods, Map, Set & Object Methods ===");

{
  const cart = [
    { id: 101, name: "Laptop", price: 50000, quantity: 1, category: "Electronics" },
    { id: 102, name: "Mouse", price: 800, quantity: 2, category: "Accessories" },
    { id: 103, name: "Keyboard", price: 1500, quantity: 1, category: "Accessories" },
    { id: 104, name: "Monitor", price: 12000, quantity: 1, category: "Electronics" },
    { id: 105, name: "Headphones", price: 2500, quantity: 2, category: "Accessories" },
  ];

  const itemTotals = cart.map(({ name, price, quantity }) => ({
    name,
    total: price * quantity,
  }));
  console.log("\nmap() - item totals:");
  console.log(itemTotals);

  const productsAbove2000 = cart.filter((product) => product.price > 2000);
  console.log("\nfilter() - products priced above ₹2000:");
  console.log(productsAbove2000);

  const cartTotal = cart.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );
  console.log(`\nreduce() - total cart value: ₹${cartTotal}`);

  console.log("\nforEach() - cart details:");
  cart.forEach(({ name, category, quantity }) => {
    console.log(`${name} | ${category} | quantity: ${quantity}`);
  });

  const electronicsTotal = cart
    .filter((product) => product.category === "Electronics")
    .reduce(
      (total, product) => total + product.price * product.quantity,
      0
    );
  console.log(`\nElectronics cart value: ₹${electronicsTotal}`);

  // Theory:
  // - map() returns a transformed array; forEach() runs a callback but returns
  //   undefined, so it is used for side effects such as logging.
  // - filter() returns a new array and does not change the original cart.
  // - reduce() combines many values into one accumulator, which suits totals.
  // - map() is the method here that returns a new transformed array.
}

{
  const inventory = new Map(
    [
      [101, { name: "Laptop", price: 50000, quantity: 1, category: "Electronics" }],
      [102, { name: "Mouse", price: 800, quantity: 2, category: "Accessories" }],
      [103, { name: "Keyboard", price: 1500, quantity: 1, category: "Accessories" }],
      [104, { name: "Monitor", price: 12000, quantity: 1, category: "Electronics" }],
      [105, { name: "Headphones", price: 2500, quantity: 2, category: "Accessories" }],
    ].map(([productId, details]) => [productId, { ...details }])
  );

  console.log("\nMap inventory:");
  console.log("Product 101:", inventory.get(101));

  const laptopInventory = inventory.get(101);
  if (laptopInventory === undefined) {
    throw new Error("Inventory is missing product 101.");
  }
  laptopInventory.quantity = 2;
  console.log("Updated product 101:", inventory.get(101));

  inventory.delete(103);
  console.log("After deleting product 103:");
  for (const [productId, details] of inventory) {
    console.log(`${productId}: ${details.name}, quantity ${details.quantity}`);
  }

  const emails = [
    "rahul@gmail.com",
    "priya@gmail.com",
    "rahul@gmail.com",
    "arjun@gmail.com",
    "priya@gmail.com",
  ];
  const uniqueEmails = [...new Set(emails)];
  console.log("\nUnique emails:", uniqueEmails);

  // Theory:
  // - Map stores key-value pairs, supports keys of any type, preserves
  //   insertion order, and provides a size property.
  // - A plain object is usually used for string or symbol property keys.
  // - Set stores each value once and preserves the order of first insertion.
  // - A Map can use an object as a key; object keys are compared by identity.
}

{
  const productConfig = { name: "Laptop", price: 50000, stock: 20 };
  const frozenConfig = Object.freeze({ ...productConfig });
  const sealedConfig = Object.seal({ ...productConfig });

  const attemptOperation = (label, operation) => {
    try {
      operation();
      console.log(`${label}: succeeded`);
    } catch (error) {
      console.log(`${label}: blocked (${error.name})`);
    }
  };

  console.log("\nObject.freeze() attempts:");
  attemptOperation("Change frozen price", () => {
    frozenConfig.price = 48000;
  });
  attemptOperation("Add to frozen object", () => {
    frozenConfig.discount = 2000;
  });
  attemptOperation("Delete from frozen object", () => {
    delete frozenConfig.stock;
  });

  console.log("\nObject.seal() attempts:");
  attemptOperation("Change sealed price", () => {
    sealedConfig.price = 48000;
  });
  attemptOperation("Add to sealed object", () => {
    sealedConfig.discount = 2000;
  });
  attemptOperation("Delete from sealed object", () => {
    delete sealedConfig.stock;
  });
  console.log("Final sealed object:", sealedConfig);

  // Theory:
  // - freeze() prevents adding, deleting, or changing own properties.
  // - seal() prevents adding and deleting properties, but existing writable
  //   properties can still be changed.
  // - Both operations are shallow: nested objects are not frozen or sealed.
  // - Shallow freezing protects only the top-level object's properties.
}
