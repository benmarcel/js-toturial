// Example 1: Simple Lexical Scope
function outer() {
  let outerVar = "I’m from outer!";

  function inner() {
    console.log(outerVar);
  }

  inner(); 
}

outer(); // Output: I’m from outer!

function outer() {
  let outerVar = "Still here!";
  return function inner() {
    console.log(outerVar);
  };
}

const fn = outer();
fn(); // Output: Still here!
