"use strict";

class Product {
  constructor(id, name, price, quantity) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }
}

const customer = {
  name: "Rahul",
  email: "rahul@gmail.com",
};
const { name: customerName, email: customerEmail } = customer;

const products = [
  new Product(1, "Laptop", 50000, 1),
  new Product(2, "Mouse", 1000, 2),
  new Product(3, "Monitor", 15000, 1),
  new Product(4, "Keyboard", 2000, 1),
];

const productTotals = products.map(({ id, name, price, quantity }) => ({
  id,
  name,
  price,
  quantity,
  total: price * quantity,
}));

const productsOver5000 = products.filter(({ price }) => price > 5000);
const orderTotal = productTotals.reduce(
  (total, product) => total + product.total,
  0
);
const uniqueProductIds = new Set(products.map(({ id }) => id));
const inventory = new Map(
  products.map(({ id, name, price, quantity }) => [
    id,
    { name, price, quantity },
  ])
);

const orderConfiguration = Object.freeze({
  currency: "INR",
  status: "Processing...",
});

const order = {
  customer: { name: customerName, email: customerEmail },
  products: productTotals,
  total: orderTotal,
  productIds: [...uniqueProductIds],
  configuration: orderConfiguration,
};

const confirmOrder = async (orderToConfirm) => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (orderToConfirm.total <= 0) {
    throw new Error("Order total must be greater than zero.");
  }

  return "Confirmed Successfully!";
};

const printOrderSummary = async () => {
  const serializedOrder = JSON.stringify(order);
  const laptopInventory = inventory.get(1);

  if (laptopInventory === undefined) {
    throw new Error("Inventory is missing the Laptop.");
  }

  console.log("Serialized order:", serializedOrder);
  console.log(
    "Products over ₹5000:",
    productsOver5000.map(({ name }) => name).join(", ")
  );
  console.log("Inventory lookup:", laptopInventory);
  console.log("Inventory size:", inventory.size);
  console.log("Order configuration frozen:", Object.isFrozen(orderConfiguration));

  console.log("\n====== QUICKCART ORDER SUMMARY ======");
  console.log(`Customer: ${customerName}`);
  console.log("Products:");
  productTotals.forEach(({ name, total }) => {
    console.log(`${name.padEnd(10)}- ₹${total}`);
  });
  console.log(`Total Order Amount: ₹${orderTotal}`);
  console.log(`Unique Products: ${uniqueProductIds.size}`);
  console.log(`Order Status: ${orderConfiguration.status}`);

  try {
    const confirmationMessage = await confirmOrder(order);
    console.log(`Order Status: ${confirmationMessage}`);
  } catch (error) {
    console.error(`Order confirmation failed: ${error.message}`);
  }

  console.log("=====================================");
};

printOrderSummary().catch((error) => {
  console.error("Unable to create the order summary:", error);
});
