// 1.             Arrays in js:
//      Array: An Array is a special variable used to store multiple values in a single variable.
//    Index is the position of array items.
//    Index starts from 0.

//         Array properties:  (Property gives information about array.)
//    Length: length tells total number of items in array.


//            Common Array Methods:
//  Array methods are built-in functions used to perform actions on arrays.
// 1. push()       - add item at end
//   Syntax       - array.push(value)

//2. pop()        - remove last item
//   Syntax       - array.pop()

//3. shift()      - remove first item
//   Syntax       - array.shift()

//4. unshift()    - add item at beginning
//   Syntax       - array.unshift(value)

//5. includes()   - check value exists or not
//   Syntax       - array.includes(value)

//6. indexOf()    - find index position of value
//   Syntax       - array.indexOf(value)

//7. slice()      - cut part of array (original won't change)
//   Syntax       - array.slice(start, end)

//8. splice()     - add/remove/replace items
//   Syntax       - array.splice(start, deleteCount, newValue)

//9. sort()       - arrange values in order
//   Syntax       - array.sort()

//10. reverse()   - reverse the array
//   Syntax      - array.reverse()

//11. concat()    - combine arrays
//    Syntax      - array.concat(array2)

//12. join()      - convert array to string
//    Syntax      - array.join(separator)

//13. forEach()   - loop through array
//    Syntax      - array.forEach(function)

//14. map()       - create modified new array
//    Syntax      - array.map(function)

//15. filter()    - return matching values
//    Syntax      - array.filter(function)

//16. find()      - return first matching value
//    Syntax      - array.find(function)

//17. some()      - check if any value matches
//    Syntax      - array.some(function)

//18. every()     - check if all values match
//    Syntax      - array.every(function)

//19. reduce()    - combine all values into one
//    Syntax      - array.reduce(function, initialValue)

//20. findIndex() - return index of matching value
//    Syntax      - array.findIndex(function)

//21. flat()      - flatten nested arrays
//    Syntax      - array.flat(depth)

//22. fill()      - fill array with value
//    Syntax      - array.fill(value)

//23. at()        - access value using index
//    Syntax      - array.at(index)

//24. toString()  - convert array to string
//    Syntax      - array.toString()

//25. isArray()   - check if value is array
//    Syntax      - Array.isArray(value)


                 // Array Iteration Methods:
//      Iteration means looping through array items one by one. 

//       Common Array Iteration Methods
//1. forEach()   - run function for every item
//   Syntax      - array.forEach(function)

//2. map()       - create new modified array
//   Syntax      - array.map(function)

//3. filter()    - return matching values
//   Syntax      - array.filter(function)

//4. find()      - return first matching value
//   Syntax      - array.find(function)

//5. findIndex() - return index of matching value
//   Syntax      - array.findIndex(function)

//6. some()      - check if any item matches
//   Syntax      - array.some(function)

//7. every()     - check if all items match
//   Syntax      - array.every(function)

//8. reduce()    - combine all values into one
//   Syntax      - array.reduce(function, initialValue)  These are most important Iteration methods


//9. reduceRight() - reduce values from right to left
//   Syntax        - array.reduceRight(function, initialValue)

//10. entries()  - return index and value pairs
//    Syntax     - array.entries()

//11. keys()     - return array indexes
//    Syntax     - array.keys()

//12. values()   - return array values
//    Syntax     - array.values()

//13. flatMap()  - map and flatten array
//    Syntax     - array.flatMap(function)



//            JavaScript Strings:
//  String is text data written inside quotes.

//Why Strings are Important?
//   Strings are used for:
//   names
//   messages
//   emails
//   passwords
//   search text

//      String Index (VERY IMPORTANT)
//  Each character has a position called index.
//  Index starts from 0.
//  eg: let text = "Hello";  ( H-0, E-1, L-2, L-3, O-4 )

//  Accessing Characters
     let text = "Hello";
      console.log(text[0]);
//      (output - H)

//  Changing Characters
//  Strings are immutable.(Strings immutable ആണ്)
//  That means characters cannot be changed directly.
//   (Direct ആയി characters change ചെയ്യാൻ കഴിയില്ല.)

//Strings are written inside:
//     double quotes " "
//     single quotes ' '
//     backticks ` `

//  Template Literals (IMPORTANT)
//Backticks ` ` are called template literals.
// Used for:
//        multiline strings
//        variable insertion

//          String Property
//     length  (Counts total characters)
//   eg:
       let text = "Hello";
       console.log(text.length); // output - 5

//             String Methods:
//  Common String Methods
//1. toUpperCase() - CAPITAL letters
//2. toLowerCase() - small letters
//3. includes()    - check word exists
//4. indexOf()     - find position
//5. slice()       - cut string
//6. replace()     - replace word
//7. trim()        - remove spaces
//8. split()       - string to array  


//          Regular Expressions (RegEx)
//   RegEx is a pattern used for searching and validating text.

//  RegEx (Regular Expression) is a pattern used to:
//      search text
//      match text
//      validate text
//Real-Life Examples:
//  RegEx is used for:
//   Email validation
//   Password checking
//   Phone number validation
//   Search functionality

//   Creating RegEx
//    Syntax :
//        /pattern/
//           OR
//     new RegExp("pattern")

//         test() Method:  (MOST IMPORTANT)
//     Checks whether pattern exists.
//     Returns true or false.
//Example:
    let text = "hello world";
    let pattern = /hello/;
  console.log(pattern.test(text));
//Output: true

//       Common RegEx Symbols
//     Symbol	     Meaning	        
//     \d	      any number	       
//     \D	      non-number	       
//     \w	      letter/number/_	
//     \W	      special character	
//     \s	      space	
//     \S	      non-space	
//      .    	  any character	
//      ^	      starts with	
//      $	      ends with	
//      +	      one or more
//      *	      zero or more	
//      ?	      optional	

//   RegEx Flags
//    Flag	      Meaning
//      g	    global search (Finds all matches)
//      i	    ignore case (Ignores uppercase/lowercase)
//      m	    multiline


//              Literals:
//    Literal is a fixed value written directly in code.

//           Types of Literals in JavaScript
//   Literal Type	                                                       Example
//   Number Literal	    (Directly written number value)                       10
//   String Literal	    (Text written inside quotes)                        "Hello"
//   Boolean Literal    (true or false value)  	                             true
//   Array Literal	    (Array values written using square brackets [])       [1,2,3]
//   Object Literal	    (Object written using curly braces {})             {name:"Ali"}
//   Null Literal	    (Represents empty value)                              null
//   Undefined Literal  (Means variable has no value)	                     undefined
//   Template Literal	(Uses backticks ` `)                                  `Hello`

// Number Literal: Directly written number value.
// String Literal: Text written inside quotes.
// Boolean Literal: true or false value.