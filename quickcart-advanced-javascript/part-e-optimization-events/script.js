"use strict";

(() => {
  const debounce = (callback, delay) => {
    let timeoutId;

    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => callback(...args), delay);
    };
  };

  const throttle = (callback, delay) => {
    let lastExecutionTime = 0;

    return function (...args) {
      const currentTime = Date.now();
      if (currentTime - lastExecutionTime < delay) {
        return;
      }

      lastExecutionTime = currentTime;
      callback.apply(this, args);
    };
  };

  const products = [
    { id: 201, name: "Laptop", category: "Electronics", price: 50000 },
    { id: 202, name: "Wireless Mouse", category: "Accessories", price: 1000 },
    { id: 203, name: "Headphones", category: "Audio", price: 2500 },
  ];

  const productSearch = document.querySelector("#product-search");
  const searchStatus = document.querySelector("#search-status");
  const productList = document.querySelector("#product-list");
  const memoActions = document.querySelector("#memo-actions");
  const memoLog = document.querySelector("#memo-log");
  const propagationDemo = document.querySelector("#propagation-demo");
  const eventLog = document.querySelector("#event-log");
  const scrollStatus = document.querySelector("#scroll-status");

  let currentSearchTerm = "";

  const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

  const createProductCard = (product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const details = document.createElement("div");
    details.className = "product-details";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const category = document.createElement("p");
    category.textContent = product.category;

    details.append(name, category);

    const price = document.createElement("strong");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const removeButton = document.createElement("button");
    removeButton.className = "remove-button";
    removeButton.type = "button";
    removeButton.dataset.action = "remove";
    removeButton.dataset.productId = String(product.id);
    removeButton.setAttribute("aria-label", `Remove ${product.name}`);
    removeButton.textContent = "Remove";

    card.append(details, price, removeButton);
    return card;
  };

  const renderProducts = () => {
    const normalizedTerm = currentSearchTerm.trim().toLowerCase();
    const matchingProducts = products.filter((product) =>
      `${product.name} ${product.category}`.toLowerCase().includes(normalizedTerm)
    );

    productList.replaceChildren();

    if (matchingProducts.length === 0) {
      const emptyMessage = document.createElement("p");
      emptyMessage.className = "empty-state";
      emptyMessage.textContent = "No products match that search.";
      productList.append(emptyMessage);
    } else {
      matchingProducts.forEach((product) => {
        productList.append(createProductCard(product));
      });
    }

    searchStatus.textContent = normalizedTerm
      ? `${matchingProducts.length} product(s) found for “${currentSearchTerm}”.`
      : `Showing all ${matchingProducts.length} products.`;
  };

  const runProductSearch = debounce((searchTerm) => {
    currentSearchTerm = searchTerm;
    renderProducts();
  }, 500);

  productSearch.addEventListener("input", (event) => {
    searchStatus.textContent = "Waiting for typing to pause…";
    runProductSearch(event.currentTarget.value);
  });

  const appendActivity = (list, className, message) => {
    const placeholder = list.querySelector(".log-placeholder");
    if (placeholder) {
      placeholder.remove();
    }

    const entry = document.createElement("li");
    entry.className = className;
    entry.textContent = message;
    list.append(entry);

    while (list.children.length > 8) {
      list.firstElementChild.remove();
    }
  };

  const calculateDiscount = (price, percentage) =>
    price - (price * percentage) / 100;

  const calculateDiscountMemoized = (() => {
    const cache = new Map();

    return (price, percentage) => {
      const cacheKey = `${price}:${percentage}`;

      if (cache.has(cacheKey)) {
        const cachedResult = cache.get(cacheKey);
        appendActivity(
          memoLog,
          "log-entry log-cached",
          `Cache hit · ${formatPrice(price)} at ${percentage}% = ${formatPrice(cachedResult)}`
        );
        return cachedResult;
      }

      const result = calculateDiscount(price, percentage);
      cache.set(cacheKey, result);
      appendActivity(
        memoLog,
        "log-entry log-fresh",
        `Fresh calculation · ${formatPrice(price)} at ${percentage}% = ${formatPrice(result)}`
      );
      return result;
    };
  })();

  memoActions.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const button = event.target.closest("button[data-price][data-percentage]");
    if (!button || !memoActions.contains(button)) {
      return;
    }

    const price = Number(button.dataset.price);
    const percentage = Number(button.dataset.percentage);
    calculateDiscountMemoized(price, percentage);
  });

  const describeElement = (element) =>
    element.id ? `#${element.id}` : `<${element.tagName.toLowerCase()}>`;

  const logEvent = (message) =>
    appendActivity(eventLog, "log-entry", message);

  propagationDemo.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    if (!event.target.classList.contains("demo-action")) {
      return;
    }

    logEvent(
      `Parent handler ran · target: ${describeElement(event.target)} · currentTarget: ${describeElement(event.currentTarget)}`
    );
  });

  document.querySelector("#bubble-button").addEventListener("click", (event) => {
    logEvent(
      `Button handler ran · target: ${describeElement(event.target)} · currentTarget: ${describeElement(event.currentTarget)}`
    );
  });

  document.querySelector("#stop-button").addEventListener("click", (event) => {
    event.stopPropagation();
    logEvent(
      `Propagation stopped · target: ${describeElement(event.target)} · currentTarget: ${describeElement(event.currentTarget)}`
    );
  });

  productList.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const removeButton = event.target.closest("button[data-action='remove']");
    if (!removeButton || !productList.contains(removeButton)) {
      return;
    }

    const productId = Number(removeButton.dataset.productId);
    const productIndex = products.findIndex((product) => product.id === productId);
    if (productIndex === -1) {
      console.error(`Cannot remove unknown product ID ${productId}.`);
      return;
    }

    const [removedProduct] = products.splice(productIndex, 1);
    renderProducts();
    logEvent(
      `Delegated listener removed ${removedProduct.name} · target: ${describeElement(event.target)} · currentTarget: ${describeElement(event.currentTarget)}`
    );
  });

  let scrollRunCount = 0;
  const updateScrollStatus = throttle(() => {
    scrollRunCount += 1;
    scrollStatus.textContent =
      `Handler run ${scrollRunCount} · page position ${Math.round(window.scrollY)} px`;
  }, 1000);

  window.addEventListener("scroll", updateScrollStatus, { passive: true });

  renderProducts();
})();
