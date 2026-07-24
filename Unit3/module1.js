
//A module is just a separate JavaScript file with reusable code.
//Modules are code blocks that can export and/or import functions and values.
//JavaScript modules allow you to split code into separate files and reuse them efficiently.
//Module Export:Used to send code out of a file.

// Basic Module Example (Named Export)
// Export multiple functions
export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}
export function greet(){
    console.log("hello everyone");
}

// Export as default (single object)
export default { add, multiply ,greet};



  
















//A namespace object is an object that contains all exports of a
//  module and is created using import * as.
// Multiple named exports
export function toUpper(str) {
  return str.toUpperCase();
}

export function toLower(str) {
  return str.toLowerCase();
}

export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}