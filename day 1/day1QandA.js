//1. Q) What is Javascript?
//      Javascript is a high-level interpreted programming language that makes web pages interactive and dynamic.
//      🧱 HTML → gives structure
//      🎨 CSS → gives style
//      ⚙️ JavaScript → action (like button clicks, animations, etc.)
//     Scripting language → because it runs inside another program (like a browser) to control it.

//     Programming language → because it has variables, loops, functions — everything needed to build full apps (like in Node.js).
//      JavaScript started as a scripting language (to control the browser),
//      but it grew into a programming language (to build full applications).

//2. Q) What is a variable?
//      A variable is like a container used to store data (values) in a program.
//      You can put something in it, use it later, or change it.
  
//     var
//      Scope: Function-scoped
//      Can reassign: ✅ Yes
//      Can redeclare: ✅ Yes
// Example:
      var x = 5;
      x = 10;       
      var x = 20;   
      console.log(x); 

//   let -Modern (ES6) 
//    Scope: Block-scoped
//    Can reassign: ✅ Yes
//    Can redeclare: ❌ No
// Example:
      let y = 5;
      y = 10;       // reassignment allowed
      // let y = 20; // ❌ Error: cannot redeclare
      console.log(y); // 10
  
//    const
//     Scope: Block-scoped
//     Can reassign: ❌ No
//     Can redeclare: ❌ No
// Example:
      const a = 5;
      console.log(a); // 5

//3. Q) What is scope?
//     Scope means where a variable is available or accessible in your code.
//     Types of Scope in JavaScript:
//     1. Global Scope :Accessible everywhere
// Example:
      var x = 10; // global variable
      function test() {
      console.log(x); 
    }
    console.log(x); // ✅ can access

//     2. Function Scope: Only inside the function
// Example:
       function myFunc() {
       var y = 20;
       console.log(y);
    }
//   console.log(y); // ❌ Error: y is not defined

//    3. Block Scope: Only inside {}
// Example:
       if(true){
       let z = 30;
       const w = 40;
       console.log(z, w); 
    }

//4. Q) JavaScript Data Types - Primitive Data Types, Non-Primitive (Reference) Data Types
//      1. Primitive Data Types
//      Primitive = simple data, cannot be changed, stored by value.
//      Stored directly in memory.
//      Stored directly in memory
//      Immutable (value cannot be changed, only replaced)
//      Compared by value
//       ( Primitive = simple values (like number, text) )

//    There are 7 primitive types :
//    Number, String, Boolean, Undefined, Null, Symbol, BigInt
//    let num = 10, str = "Hi", bool = true, undef, empty = null, id = Symbol('id'), big = 123n;
// Example:
     let d = 10;
     let b = d;
     d = 20;
     console.log(b); // 10
  
//   Non-Primitive (Reference) Data Types : 
//   Non-primitive = complex types, modifiable, stored by reference.
//   Stored by reference (memory address)
//   Mutable (can change values inside)
//   Compared by reference, not value

//  There are 3 main reference types:
//  1.Object
//       Collection of key–value pairs.
   let person = {
     name: "John",
     age: 25,
     country: "India"
   };
    console.log(person.name); // John
    console.log(person.age);  // 25

//  2. Array
//       Ordered list of values.
    let fruits = ["Apple", "Banana", "Mango"];
      console.log(fruits[0]); // Apple
      console.log(fruits[2]); // Mango

//  3. Function
//       A block of code. 
    function greet(name) {
      console.log("Hello " + name);
    }
    greet("Thasli");  
// Output: Hello Thasli

//5. Q) Type Conversion in JavaScript – implicit,explicit
//  Type conversion means changing data from one type to another
//  (e.g., string → number, number → string).  

//  There are 2 types of conversions:
//  1️. Implicit Conversion (Automatic)
//  2. Explicit Conversion (Manual)

//  Implicit Type Conversion:
//    JavaScript automatically converts data types when needed.
//  (You don’t have to do anything — JS does it on its own.)
// Example:
     "5" + 1  // "51"
     "5" - 1  // 4
     true + 2 // 3

//  Explicit Type Conversion:
//    You convert types yourself using functions.
// Example:
      Number("5") + 1      // 6
      String(5) + "1"      // "51"
      Boolean("")          // false


 //6. Q) Falsy Values in JavaScript
//   “Falsy” values are values that become false when converted to a Boolean.

// In JavaScript, only 7 values are falsy — everything else is truthy.
// List of Falsy Values:
  // Value	          Explanation
  
 // false	       The boolean value false
 //   0	           The number zero
 //  -0	           Negative zero
 //  ""	           Empty string
 //  null	         No value
 //  undefined     Not defined
 //  NaN	         Not a number

// Example:
    if (0) {
      console.log("true");
   } else {
      console.log("false");
}
// Output: false


//7. Q) Javascript Operators
//  Operators are symbols that perform operations on values or variables.
// JavaScript has several types of operators.     
//  1. Arithmetic Operators
//     Used for math calculations
    let e = 10;
    let f = 3;
    console.log(e + f);  // 13 (Addition)
    console.log(e - f);  // 7  (Subtraction)
    console.log(e * f);  // 30 (Multiplication)
    console.log(e / f);  // 3.333... (Division)
    console.log(e % f);  // 1 (Remainder)
    console.log(e ** f); // 1000 (Exponent)

//  2. Assignment Operators
//     Used to assign values.
    let x = 5;      // =
    x += 3;         // x = x + 3 → 8
    x -= 2;         // x = x - 2 → 6
    x *= 4;         // x = x * 4 → 24
    x /= 3;         // x = x / 3 → 8
    x %= 5;         // x = x % 5 → 3
    x **= 2;        // x = x ** 2 → 9

//  3. Comparison Operators
//     Used to compare values (returns true/false).
    console.log(10 == "10");   // true
    console.log(5 != 3);       // true
    console.log(5 !== "5");    // true
    console.log(7 > 3);        // true
    console.log(7 < 3);        // false
    console.log(5 >= 5);       // true
    console.log(4 <= 2);       // false

//  4. Logical Operators
//     Used to combine conditions
//  AND (&&) – both conditions must be true
       console.log(5 > 3 && 10 > 5); // true
//  OR (||) – at least one condition must be true
       console.log(5 > 10 || 10 > 5); // true
//  NOT (!) – reverses the value
       console.log(!true);  // false
       console.log(!false); // true

//  5. String Operators
     let name = "Thasli";
     name += " Noushu";
     console.log(name);

//  6. Ternary Operator
//     Shortcut for if-else
    let age1 = 18;
    let result = age1 >= 18 ? "Adult" : "Minor";
    console.log(result); // Adult

//  7. Type Operators
//         typeof    
     typeof 10;       // "number"
     typeof "hello";  // "string"

//8. Q) Nullish Coalescing Operator (??)
//     The ?? operator returns the right-hand value only if the left-hand value is null or undefined.
//     Otherwise, it returns the left-hand value.
//     Syntax - value1 ?? value2
//     If value1 is NOT null/undefined, return value1
//     Otherwise, return value2
// Example:
     let age2 = 0;
     let userAge2 = age2 ?? 18;
     console.log(userAge2); // 0  (because 0 is NOT null/undefined)

//9. Q)  Difference between || and ?? 
//     || → Use when value must be truthy  
//      Treats these as falsy:
//      false, 0, "", null, undefined, NaN 
      let score = 0;
      let displayScore = score || 10;
      console.log(displayScore);  // 10  (because 0 is treated as falsy)

//     ?? → Use when value must be not null/undefined
//     Only treats:
//     null
//     undefined 
// Example:
      let age3 = 0;
      let userAge = age3 ?? 18;
      console.log(userAge);  // 0  (because 0 is valid)

//10. Q) Difference between == and ===
//       == → Loose equality 
//       Compares only values
//       Converts types before comparing
// Example:
     5 == "5"             // true  (string → number)
     0 == false          // true  (false → 0)
     null == undefined  // true

//    === → Strict equality  
//      Compares value + type
//      No type conversion
// Example:
      5 === "5"       // false  (number ≠ string)
      0 === false     // false  (number ≠ boolean)
      null === undefined // false

//11. Q) Conditional statements
//     Conditional statements allow your program to make decisions and run different code based on conditions (true/false).
// Example:
     let marks = 35;
     if (marks >= 40) {
     console.log("Pass");
     } else {
     console.log("Fail");
     }

//12. Q) JavaScript Loops
//     Loops allow you to repeat a block of code multiple times without writing it again and again.
// — until a certain condition becomes false.


// Types of Loops in JavaScript

// Loop Type	              Used For
// 1.for loop   - Runs the code a specific number of times.          
  for (let i = 1; i <= 5; i++) {
    console.log(i);
  }
// 2. while	loop   - Runs the code as long as the condition is true.
  let j = 1;
  while (j <= 5) {
  console.log(j);
  j++;
  }
// 3. do...while loop	- Runs the code at least once, then checks the condition
  let k = 1;
  do {
  console.log(k);
  k++;
  } while (k <= 5);
// 4. for...of loop - Used to loop through arrays.
  let fruits = ["Apple", "Banana", "Mango"];
  for (let fruit of fruits) {
    console.log(fruit);
  }
// 5. for...in loop	 - Used to loop through object keys.
  let user = {
  name: "John",
  age: 22,
  country: "India"
  };

  for (let key in user) {
  console.log(key + ":", user[key]);
}
