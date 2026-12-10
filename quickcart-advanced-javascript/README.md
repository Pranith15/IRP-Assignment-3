# QuickCart — Advanced JavaScript Practical Assignment

QuickCart is a six-part e-commerce assignment demonstrating modern JavaScript
through products, shopping-cart calculations, JSON handling, asynchronous order
processing, browser events, and an integrated order summary.

## Technologies

- Vanilla JavaScript (ES6+)
- HTML5 and CSS3
- Node.js for the standalone JavaScript examples
- No frameworks, libraries, or package installation required

## Project structure

```text
quickcart-advanced-javascript/
├── part-a-objects-classes/
│   └── products.js
├── part-b-array-methods/
│   └── shopping-cart.js
├── part-c-json-debugging/
│   └── json-handling.js
├── part-d-asynchronous/
│   └── order-processing.js
├── part-e-optimization-events/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── part-f-integration/
│   └── quickcart.js
├── screenshots/
│   ├── part-e-interactions.png
│   └── part-e-optimization-events.png
└── README.md
```

## Requirements and setup

1. Install a recent Node.js release (Node.js 16 or newer is recommended).
2. Open the `quickcart-advanced-javascript` folder in VS Code.
3. Open **Terminal → New Terminal** to run the JavaScript examples.

No `npm install` step is needed. Parts A–D and F run as individual Node.js
scripts. Part E is a browser page; open its `index.html` directly in a modern
browser.

## Run the parts

Run these commands from the project root:

```powershell
node .\part-a-objects-classes\products.js
node .\part-b-array-methods\shopping-cart.js
node .\part-c-json-debugging\json-handling.js
node .\part-d-asynchronous\order-processing.js
node .\part-f-integration\quickcart.js
```

To check a script without running it, use `node --check` with that script's
path. For example:

```powershell
node --check .\part-f-integration\quickcart.js
```

For Part E, open `part-e-optimization-events/index.html` in a browser and try:

- Type in the search field, then pause to observe the 500 ms debounce.
- Scroll to observe the throttled handler, limited to once per 1000 ms.
- Run the same discount calculation twice to see a cache hit.
- Compare **Bubble click** with **Stop propagation**.
- Remove a product and observe the delegated parent listener log.

## Part summaries

### Part A — Objects, prototypes, and classes

`products.js` creates products with a constructor function and a shared
`Product.prototype.displayProduct()` method. It then demonstrates an ES6
`Product` class, `ElectronicProduct` and `ClothingProduct` subclasses, and
answers the prototype and inheritance questions. Checkout examples cover
discounts, template literals, destructuring, rest parameters, and spread.

### Part B — Array methods, Map, Set, and object methods

`shopping-cart.js` uses the five products and values from the assignment. It
demonstrates `map()`, `filter()`, `reduce()`, and `forEach()`, including the
cart total of **₹70,100** and Electronics total of **₹62,000**. It also
demonstrates inventory operations with `Map`, duplicate removal with `Set`,
and the behavior of `Object.freeze()` and `Object.seal()`.

### Part C — JSON handling and debugging

`json-handling.js` stringifies and parses the specified order. It demonstrates
how JSON treats `undefined`, functions, `null`, `NaN`, `Infinity`, invalid
JSON, circular references, and `Date` objects, with the six output/error
examples from the assignment.

### Part D — Asynchronous JavaScript

`order-processing.js` demonstrates event-loop ordering, callbacks, a Promise
chain, and async/await with success and failure handling. Its mock product,
payment, and delivery APIs use the assignment’s messages and delays. The file
also demonstrates `Promise.all()`, `Promise.allSettled()`, `Promise.race()`,
and `Promise.any()`.

### Part E — Performance optimization and DOM events

The `part-e-optimization-events/` page demonstrates debounced product search,
throttled scrolling, memoization with a closure, event bubbling,
`stopPropagation()`, and event delegation for product removal. It also explains
`event.target` versus `event.currentTarget` and includes responsive styling.

![Part E — responsive QuickCart interaction page](./screenshots/part-e-optimization-events.png)

![Part E — memoization, bubbling, and delegated removal](./screenshots/part-e-interactions.png)

### Part F — Final integration

`quickcart.js` builds Rahul’s order from the specified four products. It uses
a `Product` class, destructuring, `map()`, `filter()`, `reduce()`, `Set`,
`Map`, `Object.freeze()`, and `JSON.stringify()`. The order total is computed
as **₹69,000**; an async confirmation prints the processing and success
statuses.

## GitHub submission

To submit the assignment in a public GitHub repository:

1. Create a **public** repository named `quickcart-advanced-javascript` on
   GitHub. Since this project already contains a README, leave GitHub’s
   “Add a README” option unchecked when creating the repository.
2. In the VS Code terminal, from this project’s root folder, run:

   ```powershell
   git init
   git add .
   git commit -m "Complete QuickCart JavaScript assignment"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/quickcart-advanced-javascript.git
   git push -u origin main
   ```

3. Replace `<YOUR-USERNAME>` with your GitHub username. If Git asks you to
   authenticate, complete the sign-in flow it provides.
4. Open the repository on GitHub and copy its address from the browser’s
   address bar. It will look like:
   `https://github.com/<YOUR-USERNAME>/quickcart-advanced-javascript`
5. Submit that public repository URL. If a Loom/live-demo link is required and
   you are not providing one, enter `N.A.` as allowed by the assignment.
