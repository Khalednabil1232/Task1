// Part1 )

//Q1)
            // let x = Number("123") + 7;
            // console.log(x);

/////////////////////////////////////////////////////////////////        
 
//Q2)
//             function checkFalsy(value) {
//     return value ? value : "Invalid";
// }
// console.log(checkFalsy(0));

/////////////////////////////////////////////////////////////////
//Q3)
    // for(let i=1; i<=10 ;i++){
    //     if(i % 2 ===0 )continue;
    //     console.log(i)
    // }

/////////////////////////////////////////////////////////////////

//Q4)
//     const arr = [1, 2, 3, 4, 5];

// const evenNum = arr.filter(function(num) {
//     return num % 2 === 0;
// });

// console.log(evenNum); 
/////////////////////////////////////////////////////////////////

// Q5)
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];

// const merged = [...arr1, ...arr2];
// console.log(merged);

/////////////////////////////////////////////////////////////////

//Q6)
// function dayNum(num) {
//     switch (num) {
//         case 1:
//             return "Sunday";
//         case 2:
//             return "Monday";
//         case 3:
//             return "Tuesday";
//         case 4:
//             return "Wednesday";
//         case 5:
//             return "Thursday";
//         case 6:
//             return "Friday";
//         case 7:
//             return "Saturday";
//         default:
//             return "Invalid day";
//     }
// }

// console.log(dayNum(2)); 


/////////////////////////////////////////////////////////////////

//Q7)
//     const strings = ["a", "ab", "abc","abcd"];

// const lengths = strings.map(function(str) {
//     return str.length;
// });

// console.log(lengths); 

/////////////////////////////////////////////////////////////////

//Q8)
//     function div(num) {
//     if (num % 3 === 0 && num % 5 === 0) {
//         return "Divisible by both";
//     } else {
//         return "Not divisible by both";
//     }
// }

// console.log(div(15)); // "Divisible by both"
// console.log(div(9));  // "Not divisible by both"

/////////////////////////////////////////////////////////////////

//Q9)
// const SquareNum = num => num * num;

// console.log(SquareNum(5)); 

/////////////////////////////////////////////////////////////////

//Q10)

// const person = {name: 'John', age: 25};

// function personInfo({name, age}) {
// return name + " is " + age + " years old";
// }

// console.log(personInfo(person)); 

/////////////////////////////////////////////////////////////////

//Q11)

// function sumNum() {
//     let total = 0;
//     for (let i = 0; i < arguments.length; i++) {
//         total += arguments[i];
//     }
//     return total;
// }

// console.log(sumNum(1, 2, 3, 4, 5)); 

/////////////////////////////////////////////////////////////////
//Q12)

// function delayMessage() {
//     return new Promise(resolve => {
//         setTimeout(() => resolve("Success"), 3000);
//     });
// }

// delayMessage().then(console.log);

/////////////////////////////////////////////////////////////////
//Q13)

// function findMaxNum(arr) {
//     return Math.max(...arr);
// }

// console.log(findMaxNum([1, 3, 7, 2, 4])); 


/////////////////////////////////////////////////////////////////
//Q14)

// function getObjectValues(obj) {
//     return Object.values(obj);
// }

// console.log(getObjectValues({name: "John", age: 30})); 


/////////////////////////////////////////////////////////////////
//Q15)

// function splitStr(str) {
//     return str.split(" ");
// }

// console.log(splitStr("Khaled Nabil Ali")); 

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// Part2)

/*
1. Difference between forEach and for...of
- forEach: Executes a function on each element of an array. Cannot use break/continue.

- for...of: Iterates over array elements or any iterable. Can use break/continue.

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
2. Hoisting and Temporal Dead Zone (TDZ)
- Hoisting: Variables and functions are "lifted" to the top of their scope before execution.
  Example:
    console.log(a); // undefined
    var a = 5;
- TDZ: The period between the start of a scope and when let/const is declared. Access before declaration causes ReferenceError.
  Example:
    console.log(b); // ReferenceError
    let b = 5;
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
3. Difference between == and ===
== : Compares value only, converts type if needed.
  Example: 5 == "5" // true
=== : Compares value and type, no conversion.
  Example: 5 === "5" // false
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
4. How try-catch works and why it's important in async operations
- try: attempts to execute code
- catch: handles any error
- Important in async to prevent program crash
    }
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
5. Difference between type conversion and coercion
- Type Conversion (explicit): Manual conversion
  Example: Number("123") -> 123, String(123) -> "123"
- Type Coercion (implicit): JS automatically converts types
  Example: "5" - 2 -> 3,
   "5" + 2 -> "52"

*/
