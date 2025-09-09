function makeCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter1 = makeCounter();
console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter1()); // 3



// Closures in Loops

// The famous for + setTimeout issue.

for (var i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 100);
}// Output: 4, 4, 4 (not 1, 2, 3 as might be expected)

// Solution 1: Using let instead of var
for (let i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 100);


}

// Solution 2: Using IIFE (Immediately Invoked Function Expression)
for (var i = 1; i <= 3; i++) {
  ((j) => {
    setTimeout(() => console.log(j), 100);
  })(i);
}
// Output: 1, 2, 3

// Use setTimeout argument
for (var i = 1; i <= 3; i++) {
  setTimeout((x) => console.log(x), 100, i);
}
