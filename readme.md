1. What is Scope?

Scope defines where variables can be accessed in your code.

Global Scope → Available everywhere.

Function Scope → Variables declared inside a function with var are only available inside that function.

Block Scope → Variables declared with let or const inside {} are only available in that block.

2. Lexical Scoping
Definition

Lexical scoping means a function can access variables from the scope in which it was defined, not where it is called.

👉 It’s about where the function sits in the code.

Example 1: Simple Lexical Scope
function outer() {
  let outerVar = "I’m from outer!";

  function inner() {
    console.log(outerVar);
  }

  inner(); 
}

outer(); // Output: I’m from outer!


✅ inner can access outerVar because of lexical scoping.

Example 2: Function Called Elsewhere
function outer() {
  let outerVar = "Still here!";
  return function inner() {
    console.log(outerVar);
  };
}

const fn = outer();
fn(); // Output: Still here!


✅ Even though fn is called outside outer(), it still remembers outerVar.
This leads us to closures.

3. Closures
Definition

A closure is created when:

A function is defined inside another function, AND

The inner function remembers and can access the outer function’s variables, even after the outer function has returned.

👉 A closure = function + its lexical environment.

Example 1: Counter Function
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


✅ counter1 is a closure — it “remembers” count even after makeCounter is done.

Example 2: Private Variables
function secretBox() {
  let secret = "🗝️ Hidden!";

  return {
    getSecret: function () {
      return secret;
    },
    setSecret: function (newSecret) {
      secret = newSecret;
    }
  };
}

const box = secretBox();
console.log(box.getSecret()); // 🗝️ Hidden!
box.setSecret("🔒 Updated Secret");
console.log(box.getSecret()); // 🔒 Updated Secret


✅ Closures allow us to encapsulate data (like private variables in OOP).

4. Closures in Loops

The famous for + setTimeout issue.

for (var i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 100);
}


Output:

4
4
4


Why?

var is function-scoped → only one i.

By the time callbacks run, loop is done → i = 4.

Fix 1: Use let (block scope)
for (let i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 100);
}


✅ Output: 1 2 3

Fix 2: Use IIFE
for (var i = 1; i <= 3; i++) {
  (function(x) {
    setTimeout(() => console.log(x), 100);
  })(i);
}


✅ Output: 1 2 3

Fix 3: Use setTimeout argument
for (var i = 1; i <= 3; i++) {
  setTimeout((x) => console.log(x), 100, i);
}


✅ Output: 1 2 3

5. Real-World Analogies

Lexical Scope → Think of a house:

The kitchen can access things from the living room because they are in the same house.

Closure → Think of a recipe passed down:

Even when the cook leaves the house, they remember the family recipe.

6. Key Rules

Functions in JavaScript form closures automatically.

Closures capture variables, not values.

With var, all closures in a loop share the same variable.

With let, each iteration gets its own variable.

Closures are powerful for:

Data privacy

Asynchronous code

Functional programming

7. Practice Exercises

Write a function adder(x) that returns another function which adds x to its input.

const add5 = adder(5);
console.log(add5(10)); // 15


Create a function that generates unique IDs using a closure.

const nextId = idGenerator();
console.log(nextId()); // 1
console.log(nextId()); // 2


Fix the for + setTimeout loop problem using:

let

IIFE

setTimeout argument

8. Summary

Lexical Scope: Functions access variables where they are defined.

Closure: Function + its lexical scope, kept alive even after the outer function has returned.

Gotcha: Closures in loops with var → all callbacks share the same variable.

Fix: Use let, IIFE, or function arguments.



1. What is Inheritance?

Inheritance means objects can share and reuse properties/methods from other objects.

In many languages (Java, C++), this is done using classes.

In JavaScript, inheritance is built on prototypes.

2. What is a Prototype?

Every JavaScript object has a hidden property called [[Prototype]].

This prototype is simply a reference to another object.

If a property is not found on the object itself, JavaScript looks for it in its prototype (and keeps going up the chain).

👉 This lookup process is called the prototype chain.

3. Real-World Analogy

Think of prototypal inheritance like a family tree:

A child can use their own things (toys, clothes).

If they don’t have something, they can borrow it from their parent.

If the parent doesn’t have it, maybe the grandparent does.

Eventually, if no one in the chain has it, it’s undefined.

4. Basic Example
const animal = {
  eats: true,
  walk() {
    console.log("Animal walks");
  }
};

const rabbit = {
  jumps: true
};

// Make rabbit inherit from animal
rabbit.__proto__ = animal;

console.log(rabbit.eats); // true (inherited)
rabbit.walk();            // "Animal walks" (inherited)
console.log(rabbit.jumps); // true (own property)


✅ rabbit didn’t define eats or walk, but it can still access them through its prototype (animal).

5. Prototype Chain
console.log(rabbit.__proto__ === animal); // true
console.log(animal.__proto__ === Object.prototype); // true
console.log(Object.prototype.__proto__); // null (end of chain)


👉 If a property/method isn’t found on the object, JS goes up the chain:
rabbit → animal → Object.prototype → null

6. Creating Objects with Object.create()

Instead of manually setting __proto__, use Object.create().

const animal = {
  eats: true,
  walk() {
    console.log("Animal walks");
  }
};

const rabbit = Object.create(animal);
rabbit.jumps = true;

console.log(rabbit.eats); // true
rabbit.walk();            // "Animal walks"


✅ Clean, modern way to establish inheritance.

7. Constructor Functions and Prototypes

Before ES6 class, JavaScript used constructor functions with prototype.

function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function() {
  console.log(this.name + " makes a noise.");
};

const dog = new Animal("Rex");
dog.speak(); // Rex makes a noise.


✅ The speak method is not on dog itself but on Animal.prototype.

8. ES6 Classes (Syntax Sugar)

Classes in JavaScript are just syntactic sugar over prototypal inheritance.

class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(this.name + " makes a noise.");
  }
}

class Dog extends Animal {
  speak() {
    console.log(this.name + " barks.");
  }
}

const rex = new Dog("Rex");
rex.speak(); // Rex barks


✅ Under the hood, this still uses prototypes.

9. Important Points

Functions in JS have a special property: prototype.

Objects created with new use that prototype as their [[Prototype]].

Methods are usually defined on the prototype so all instances share them (memory efficient).

The prototype chain is how inheritance is implemented.

10. Gotchas

Shadowing Properties:
If an object defines its own property, it will shadow the one from its prototype.

rabbit.walk = function() {
  console.log("Rabbit hops instead");
};
rabbit.walk(); // Rabbit hops instead


Performance:
Looking up deeply nested properties in a long prototype chain can affect performance.
(But in practice, modern JS engines optimize well.)

this Binding:
this always refers to the object before the dot, not necessarily the prototype owner.

11. Real-World Example

Imagine a web app with different user roles:

const user = {
  login() {
    console.log("User logged in");
  }
};

const admin = Object.create(user);
admin.deleteUser = function() {
  console.log("Admin deleted a user");
};

admin.login();       // User logged in (from prototype)
admin.deleteUser();  // Admin deleted a user (own property)


✅ Admin reuses login from user but has its own special ability too.

12. Practice Exercises

Create a base object vehicle with a method move(). Then create car that inherits from it and add a method honk().

Write a constructor function Person(name) that has a method greet().

Create an ES6 class Animal and extend it into class Bird with an extra method fly().

Show an example where an object shadows a prototype property.

13. Summary

Prototype: Every JS object has an internal prototype ([[Prototype]]) used for inheritance.

Prototype Chain: Lookup continues up the chain until property is found or null.

Ways to Set Prototypes:

__proto__ (not recommended)

Object.create()

Constructor functions + prototype

ES6 class / extends

Use Cases:

Code reuse

Inheritance (sharing methods across objects)

Efficient memory usage


hands on :
Goal: Create a button that keeps track of how many times it was clicked — using closures to store the count privately.

HTML (index.html)
<!DOCTYPE html>
<html>
<head>
  <title>Closure Counter</title>
</head>
<body>
  <h1>Closure Counter</h1>
  <button id="btn">Click Me</button>
  <p id="display">Clicked: 0 times</p>

  <script src="counter.js"></script>
</body>
</html>

JavaScript (counter.js)
// Closure-based counter
function makeCounter() {
  let count = 0; // private variable

  return function() {
    count++;
    return count;
  };
}

// Create a closure
const counter = makeCounter();

const btn = document.getElementById("btn");
const display = document.getElementById("display");

btn.addEventListener("click", () => {
  const clicks = counter(); // closure remembers "count"
  display.textContent = `Clicked: ${clicks} times`;
});


✅ How this shows Closures:

makeCounter creates a private count.

The returned function (the closure) remembers count even after makeCounter has finished.

Each click updates the same preserved count.

🟢 Project 2: Shape Inheritance (Prototypal Inheritance in Action)

👉 Goal: Create a simple system where shapes (like Circle, Rectangle) inherit from a base Shape object.

JavaScript (shapes.js)
// Base constructor function
function Shape(color) {
  this.color = color;
}

// Shared method (on prototype)
Shape.prototype.describe = function() {
  return `A shape of color ${this.color}`;
};

// Circle constructor
function Circle(color, radius) {
  Shape.call(this, color); // call parent constructor
  this.radius = radius;
}

// Inherit from Shape
Circle.prototype = Object.create(Shape.prototype);
Circle.prototype.constructor = Circle;

// Add Circle-specific method
Circle.prototype.area = function() {
  return Math.PI * this.radius * this.radius;
};

// Rectangle constructor
function Rectangle(color, width, height) {
  Shape.call(this, color);
  this.width = width;
  this.height = height;
}

// Inherit from Shape
Rectangle.prototype = Object.create(Shape.prototype);
Rectangle.prototype.constructor = Rectangle;

// Add Rectangle-specific method
Rectangle.prototype.area = function() {
  return this.width * this.height;
};

// Testing
const redCircle = new Circle("red", 5);
console.log(redCircle.describe()); // "A shape of color red"
console.log("Circle area:", redCircle.area()); // 78.5...

const blueRect = new Rectangle("blue", 4, 6);
console.log(blueRect.describe()); // "A shape of color blue"
console.log("Rectangle area:", blueRect.area()); // 24


✅ How this shows Prototypal Inheritance:

Shape is the parent.

Circle and Rectangle inherit from Shape.

They reuse describe() from Shape.prototype.

Each also has its own area() method.