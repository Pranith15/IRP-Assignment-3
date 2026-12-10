"use strict";

console.log("=== Part D: Asynchronous JavaScript ===");

{
  console.log("\nTask 1 - event loop:");
  console.log("Order Started");
  setTimeout(() => console.log("Payment Processing"), 0);
  Promise.resolve().then(() => console.log("Payment Successful"));
  console.log("Order Completed");

  // Synchronous code runs on the call stack. Once it is empty, Promise
  // callbacks run from the microtask queue before timer callbacks in the
  // macrotask queue. The event loop coordinates these queues.
}

{
  const validateOrder = (callback) => {
    setTimeout(() => {
      console.log("Order Validated");
      callback();
    }, 1000);
  };

  const processPayment = (callback) => {
    setTimeout(() => {
      console.log("Payment Completed");
      callback();
    }, 1000);
  };

  const sendConfirmation = (callback) => {
    setTimeout(() => {
      console.log("Confirmation Sent");
      callback();
    }, 1000);
  };

  const runCallbackFlow = () =>
    new Promise((resolve) => {
      validateOrder(() => {
        processPayment(() => {
          sendConfirmation(() => {
            console.log("Callback order flow finished.");
            resolve();
          });
        });
      });
    });

  // The nested callbacks show callback hell: each dependent step adds another
  // indentation level, making longer flows harder to read and maintain.

  const validateOrderPromise = () =>
    new Promise((resolve) => {
      setTimeout(() => {
        console.log("Order Validated");
        resolve();
      }, 1000);
    });

  const processPaymentPromise = (shouldFail = false) =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail) {
          reject(new Error("Payment Failed"));
          return;
        }

        console.log("Payment Completed");
        resolve();
      }, 1000);
    });

  const sendConfirmationPromise = () =>
    new Promise((resolve) => {
      setTimeout(() => {
        console.log("Confirmation Sent");
        resolve();
      }, 1000);
    });

  const runPromiseFlow = () =>
    validateOrderPromise()
      .then(() => processPaymentPromise())
      .then(() => sendConfirmationPromise())
      .then(() => console.log("Promise order flow finished."))
      .catch((error) => {
        console.error("Promise order flow failed:", error.message);
      });

  const placeOrder = async (shouldFailPayment = false) => {
    try {
      await validateOrderPromise();
      await processPaymentPromise(shouldFailPayment);
      await sendConfirmationPromise();
      console.log("Order placed successfully (async/await).");
    } catch (error) {
      console.log(`Order failed: ${error.message}`);
    }
  };

  const productsAPI = () =>
    new Promise((resolve) => {
      setTimeout(() => resolve("Products Loaded"), 1000);
    });

  const paymentAPI = () =>
    new Promise((resolve, reject) => {
      setTimeout(() => reject(new Error("Payment Service Failed")), 1500);
    });

  const deliveryAPI = () =>
    new Promise((resolve) => {
      setTimeout(() => resolve("Delivery Loaded"), 2000);
    });

  const runPromiseCombinators = async () => {
    const apiRequests = [productsAPI(), paymentAPI(), deliveryAPI()];
    const apiNames = ["Products", "Payment", "Delivery"];

    const allTask = Promise.all(apiRequests)
      .then((results) => console.log("Promise.all:", results))
      .catch((error) =>
        console.log("Promise.all rejected:", error.message)
      );

    const allSettledTask = Promise.allSettled(apiRequests).then((results) => {
      console.log("Promise.allSettled:");
      results.forEach((result, index) => {
        if (result.status === "fulfilled") {
          console.log(`${apiNames[index]}: fulfilled (${result.value})`);
        } else {
          console.log(`${apiNames[index]}: rejected (${result.reason.message})`);
        }
      });
    });

    const raceTask = Promise.race(apiRequests)
      .then((result) => console.log("Promise.race:", result))
      .catch((error) => console.log("Promise.race rejected:", error.message));

    const anyTask = Promise.any(apiRequests)
      .then((result) => console.log("Promise.any:", result))
      .catch((error) => console.log("Promise.any rejected:", error.errors));

    await Promise.all([allTask, allSettledTask, raceTask, anyTask]);
  };

  const runAllExamples = async () => {
    console.log("\nTask 2 - callbacks:");
    await runCallbackFlow();

    console.log("\nTask 3 - Promises:");
    await runPromiseFlow();

    console.log("\nTask 4 - async/await success:");
    await placeOrder();

    console.log("\nTask 4 - async/await failure:");
    await placeOrder(true);

    console.log("\nTask 5 - Promise combinators:");
    await runPromiseCombinators();
  };

  // Promise.all() rejects as soon as one request rejects. allSettled() waits
  // for every result. race() returns the first settlement; any() returns the
  // first fulfillment, or an AggregateError if all requests reject.
  setTimeout(() => {
    runAllExamples().catch((error) => {
      console.error("Unexpected order-processing error:", error);
    });
  }, 0);
}
