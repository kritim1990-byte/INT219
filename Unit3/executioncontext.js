var x = 5;

function add() {
  var y = 10;
  console.log(x + y);
}

add();




//macrotask and microtask
console.log("Start");

setTimeout(() => {
  console.log("Timeout");   // Macrotask
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");   // Microtask
});

console.log("End");

//Start → runs immediately
// setTimeout → goes to Macrotask queue
// Promise.then → goes to Microtask queue
// End → runs
// Event loop:
// Executes all Microtasks first
// Then executes Macrotask


// After every execution:

// First empty Microtask Queue
// Then run one Macrotask