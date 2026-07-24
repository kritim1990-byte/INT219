// This code shows how nested functions can access variables from:

// their own scope
// their parent function’s scope
// the global scope

// let globalVar = "I'm global";

// function outer() {
//   let outerVar = "I'm outer";

//   function inner() {
//     let innerVar = "I'm inner";
//     console.log(innerVar);   // own scope
//     console.log(outerVar);   // outer scope
//     console.log(globalVar);  // global scope
//   }

//   inner();
// }

// outer();


//Scope Chain for inner():
//inner's Variable Environment → outer's Variable Environment → Global Variable Environment

//The scope chain is the chain of lexical environments used to resolve variables.

//When JavaScript tries to find a variable, it looks:

// In the current scope
// Then in the outer scope
// Then in the global scope
//“Lexical” means based on where code is written, not where it is called.
//Each environment has access to its outer environment

//Scope chain works only upward, not downward

// Inner can access outer & global ✔
// Outer cannot access inner ❌























//closures

//User Login Session
function createSession(username) {
  let loginCount = 0;   // private variable

  return function () {
    
    loginCount++;
    console.log(`User is ${username}, Login Count is ${loginCount}`);
  };
}
//We are calling the function createSession() and storing 
// the returned function inside the variable counter.
const user1 = createSession("Kriti");

user1(); // User: Kriti, Login Count: 1
user1(); // User: Kriti, Login Count: 2


console.dir(user1);
//console.dir() shows a detailed view of the function object in the console.






