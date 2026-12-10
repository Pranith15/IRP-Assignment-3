"use strict";

console.log("=== Part C: JSON Handling & Output-Based Debugging ===");

{
  const order = {
    orderId: 501,
    customer: "Rahul",
    amount: 5000,
    deliveryDate: undefined,
    discount: null,
    calculateTax: () => 500,
  };

  const serializedOrder = JSON.stringify(order);
  const parsedOrder = JSON.parse(serializedOrder);

  console.log("\nOrder JSON:");
  console.log(serializedOrder);
  console.log("Parsed order:", parsedOrder);
  console.log(
    "deliveryDate preserved:",
    Object.prototype.hasOwnProperty.call(parsedOrder, "deliveryDate")
  );
  console.log(
    "calculateTax preserved:",
    Object.prototype.hasOwnProperty.call(parsedOrder, "calculateTax")
  );
  console.log("discount preserved:", parsedOrder.discount);

  // In an object, JSON.stringify() omits properties whose values are undefined
  // or functions. It keeps null. JSON.parse() cannot restore omitted values.
}

{
  console.log("\nQ1 - undefined in an object:");
  console.log(JSON.stringify({ name: "Rahul", age: undefined }));
  // Output: {"name":"Rahul"}
  // Object properties with undefined values are omitted from JSON.
}

{
  console.log("\nQ2 - undefined in an array:");
  console.log(JSON.stringify([10, undefined, 30]));
  // Output: [10,null,30]
  // Array positions are preserved, so undefined becomes null.
}

{
  console.log("\nQ3 - NaN and Infinity:");
  console.log(JSON.stringify({ price: NaN, discount: Infinity }));
  // Output: {"price":null,"discount":null}
  // JSON has no representations for NaN or Infinity; they become null.
}

{
  const logExpectedError = (label, action, ExpectedError) => {
    try {
      action();
      throw new Error(`${label} did not throw the expected error.`);
    } catch (error) {
      if (!(error instanceof ExpectedError)) {
        throw error;
      }

      console.log(`${label}: ${error.name} (expected)`);
    }
  };

  console.log("\nQ4 - invalid JSON:");
  logExpectedError(
    "Parsing invalid JSON",
    () => JSON.parse("{name: 'Rahul', age: 25}"),
    SyntaxError
  );
  // JSON requires quoted property names and double-quoted string values.

  console.log("\nQ5 - circular reference:");
  const user = { name: "Rahul" };
  user.self = user;
  logExpectedError(
    "Stringifying a circular object",
    () => JSON.stringify(user),
    TypeError
  );
  // JSON cannot represent an object that refers back to itself.
}

{
  console.log("\nQ6 - Date object:");
  const serializedDate = JSON.stringify({
    createdAt: new Date("2026-01-01"),
  });
  console.log(serializedDate);
  // Output: {"createdAt":"2026-01-01T00:00:00.000Z"}

  const parsedDate = JSON.parse(serializedDate);
  console.log("Parsed createdAt type:", typeof parsedDate.createdAt);
  // Date.toJSON() serializes the date as an ISO string; JSON.parse() returns
  // that value as a string, not as a Date instance.
}
