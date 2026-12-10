"use strict";

console.log("=== Part A: Objects, Prototypes & ES6 Classes ===");

{
  // A constructor function creates objects that share Product.prototype.
  function Product(productName, price, category) {
    this.productName = productName;
    this.price = price;
    this.category = category;
  }

  // This method is shared by every Product instance instead of being copied
  // onto each instance.
  Product.prototype.displayProduct = function () {
    return `${this.productName} - ₹${this.price} (${this.category})`;
  };

  const products = [
    new Product("Laptop", 50000, "Electronics"),
    new Product("T-Shirt", 800, "Clothing"),
    new Product("Coffee Maker", 3500, "Home Appliances"),
  ];

  console.log("\nConstructor function and prototype:");
  products.forEach((product) => console.log(product.displayProduct()));

  // Theory:
  // - A prototype method is stored once and shared by instances, saving memory.
  // - `prototype` is a property of the constructor; an instance's `__proto__`
  //   exposes its internal prototype. Object.getPrototypeOf() is preferred.
  //   Product.prototype is the prototype used by instances made with `new`.
  // - When reading a property, JavaScript checks the instance first, then its
  //   prototype, and continues up the prototype chain until it finds the
  //   property or reaches null.
}

{
  // This class has its own block scope, so it can use the name Product without
  // conflicting with the constructor function above.
  class Product {
    constructor(productName, price, category) {
      this.productName = productName;
      this.price = price;
      this.category = category;
    }

    getProductDetails() {
      return `${this.productName} - ₹${this.price} (${this.category})`;
    }
  }

  class ElectronicProduct extends Product {
    constructor(productName, price, brand, warrantyYears) {
      super(productName, price, "Electronics");
      this.brand = brand;
      this.warrantyYears = warrantyYears;
    }

    getWarrantyInfo() {
      return `${this.brand} warranty: ${this.warrantyYears} year(s)`;
    }
  }

  class ClothingProduct extends Product {
    constructor(productName, price, size, material) {
      super(productName, price, "Clothing");
      this.size = size;
      this.material = material;
    }

    getClothingInfo() {
      return `Size ${this.size}, ${this.material}`;
    }
  }

  const phone = new ElectronicProduct("Smartphone", 30000, "Acme", 2);
  const jacket = new ClothingProduct("Jacket", 4500, "M", "Cotton");

  console.log("\nES6 classes and inheritance:");
  console.log(phone.getProductDetails());
  console.log(phone.getWarrantyInfo());
  console.log(jacket.getProductDetails());
  console.log(jacket.getClothingInfo());

  // Theory:
  // - `extends` makes a child class inherit methods from a parent class.
  // - `super(...)` calls the parent constructor. In a derived constructor it
  //   must run before `this` is used because the parent initializes the object.
  // - Classes are clearer syntax over prototype-based inheritance; class
  //   methods are still stored on the class's prototype.
}

{
  const applyDiscount = (price, discountPercent) =>
    price - (price * discountPercent) / 100;
  console.log("\nArrow function discount:");
  console.log(`Price after 10% discount: ₹${applyDiscount(50000, 10)}`);

  const customer = {
    name: "Rahul",
    email: "rahul@gmail.com",
    city: "Mumbai",
  };
  const { name, email } = customer;
  const productName = "Laptop";

  // Rest parameters collect any number of arguments into the `prices` array.
  const calculateTotal = (...prices) =>
    prices.reduce((sum, price) => sum + price, 0);
  const total = calculateTotal(50000);

  console.log("\nTemplate literal and destructuring:");
  console.log(
    `Hello ${name}, your order of ${productName} is confirmed. Total: ₹${total}.`
  );

  console.log("\nRest parameter:");
  console.log(`Total of sample prices: ₹${calculateTotal(50000, 1000, 2000)}`);

  // Spread copies the enumerable properties into a new object; overriding
  // `price` changes the copy without changing the original.
  const originalProduct = {
    productName: "Laptop",
    price: 50000,
    category: "Electronics",
  };
  const discountedProduct = { ...originalProduct, price: 45000 };

  console.log("\nSpread operator:");
  console.log(`Original price: ₹${originalProduct.price}`);
  console.log(`Discounted copy price: ₹${discountedProduct.price}`);
}
