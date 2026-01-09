// Q 1. Function Declaration:
//       A function declaration is a way to create a function using the function keyword.               
//Example 1. No parameters   
   function sayHello() {
   console.log("Hello World!");
   }
    sayHello();  // Output: Hello World!
//Example 2. With parameters
    function add(a, b) {
       return a + b;
   }
    console.log(add(5, 3));  // Output: 8
//Example 3. Function Doing a Task
   function greet(name) {
      console.log("Welcome " + name);
   }

   greet("Thasli"); // Output: Welcome Thasli

// Q 2. Function Expression:
//     A function expression is when you create a function and assign it to a variable. 
//Example:
    const addExp = function(a, b) {
       return a + b;
    };
    console.log(addExp(3, 4));

// Q 3. Arrow Function:
//     An arrow function is a shorter and modern way to write functions in JavaScript using the => symbol.
//Example:
    const addArrow = (a, b) => a + b;
    console.log(addArrow(10,20));

// Q 4. Anonymous Function:     
//    An anonymous function is a function without a name.
//    It is usually stored in a variable or used as a callback.
//Example:
       const greet6 = function() {
         console.log("Hello");
      };

// Q 5. Named Function Expression:
//      A Named Function Expression is a function expression where the function has its own name, even though it is stored inside a variable.
//Example:
      const greet5 = function welcome() {
        console.log("Hello!");
     };

// Q 6. Callback Function:
//      A callback function is a function that is passed as an argument to another function and is executed later. 
      function sayHello() {
        console.log("Hello");
     }
     function greet1(callback) {
        callback();
     }
       greet1(sayHello); // Output: Hello

// Q 7. First-Class Functions:
//      JavaScript has first-class functions, meaning functions are treated like values.
//      You can store them in variables, pass them as arguments, return them from other functions, etc.
//Example:
      const greet2 = function() {
       console.log("Hello");
      };

// Q 8. Higher-Order Functions:
//      A Higher-Order Function is a function that takes another function as an argument or returns another function.
//Example:
     function higherOrder(fn) {
        fn();
      }

// Q 9. Factory Function:
//      A Factory Function is a function that returns an object.
//      It is used to create multiple similar objects easily. 
//Example:
     function createUser(name, age) {
         return {
            name: name,
            age: age,
            greet3() {
              console.log("Hello " + name);
          }
      };
   }
    const user1 = createUser("Thasli", 21);
    user1.greet3(); // Hello Thasli

// Q 10. Generator Function:
//        A Generator Function is a special type of function that can pause and resume its execution.
//      It returns an iterator and uses the function* syntax with yield to produce values one at a time.
//Example:    
     function* numbers() {
        yield 1;
        yield 2;
        yield 3;
    }
   const nums = numbers();
    console.log(nums.next().value); // 1
    console.log(nums.next().value); // 2
    console.log(nums.next().value); // 3

// Q 11. Function Currying:  
//       Function Currying is a technique in JavaScript where a function takes multiple arguments one at a time, returning a new function for each argument until all arguments are received.
//Example:
     function add(a) {
        return function(b) {
          return a + b;
      };
   }
    const addFive = add(5);
    console.log(addFive(3)); // 8

// Q 12. Memoization:
//       Memoization is an optimization technique where you store the results of expensive function calls and return the cached result when the same inputs occur again.
//Example:
       const memo = {};
      function square(n) {
    if (n in memo) {
        console.log("Fetching from cache:", n);
        return memo[n];
    }
    console.log("Calculating:", n);
    memo[n] = n * n;
    return memo[n];
   }
   console.log(square(5)); // Calculating: 5 → 25
   console.log(square(5)); // Fetching from cache: 5 → 25
   console.log(square(6)); // Calculating: 6 → 36

// Q 13. Lexical Scope vs Dynamic Scope:
//    Lexical Scope:
//       Also called static scope.
//       Variables are resolved based on the position of the code in the source file.
//       JavaScript uses lexical scoping.

//  Dynamic Scope:
//      Variables are resolved based on the function call stack, not position in the source code.
//      Not used in JavaScript, but some languages like Lisp support it.

// Example for Lexical scope:
    const x = 10;
      function outer() {
        const y = 20;
        function inner() {
          console.log(x + y); // 10 + 20 = 30
       }
       inner();
     }
     outer();