//A dynamic module allows you to load JavaScript code on demand, at runtime, 
// rather than loading it upfront.

import("./dynamicmath.js").then((dynamicmath) => {
  console.log(dynamicmath.add(2, 3)); // 5
});












//Dynamic Modules use modern async/await:
async function run() {
  try {
    const module = await import("./dynamicmath.js");
    let result = module.add(8, 3);
    console.log(result); // ✅ print result
  } catch (error) {
    console.error("Error loading module:", error);
  }
}

run();

// 1	async function run()	Define a function that can use await
// 2	await import("./dynamicmath.js")	Load the module file only when needed
// 3	module.add(2, 3)	Use the exported function from the module
// 4	run()	Start the process
//This code dynamically imports a module using import(), waits for it with await, executes its function,
//  and handles errors using try-catch.