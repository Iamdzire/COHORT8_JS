// Node is a runtime environment for javascript that allows you to run javascript codes.

// console.log helps display something in terminal/print 

console.log("HELLO WORLD!!");

// Variable Declaration

var name = "chigo";
let age = 30;
const city = "new york";

console.log(name, age, city);

let x = 12
x = 20
console.log(x)

//learning javascript
/**
 * used for making multiple comment
 * like I am doing so
 */
let message = 'hellow, world';
let greeting = "welcome to javascript";
let multiline = ``



let test = "5"

console.log(typeof(test))   //This(typeof) is done to see the type of data type a value is

/** Data Types: Values/data that javascript can store
 * - String: any text encompasated into either a single('), double(") quote, or backtic(`)
 * - Number: any number
 * - Boolean: true or false
 * - undefined: See below
 * - Null: See below
 * - array: See below */
 

let integer = 42;
let floatingpoint = 3.14;
let add = integer + floatingpoint
let minus = integer - floatingpoint
let multiply = integer * floatingpoint
let divide = integer / floatingpoint

console.log(add, minus, multiply, divide)

//boolean
let isJavaScriptFun = true;
let isCodingHard = false;
console.log(isJavaScriptFun , isCodingHard)

//undefined
let result;
console.log(result)

//null
let gender = null;
console.log(gender)

//arrays: JavaScript sees arrays as object
let fruits = ["apple", "banana", "cherry", 1, 2, true];
console.log(fruits)
console.log(typeof(fruits))


/* Note: var, let, const, function declaration(not expression), and class are all hoisted. var is hoisted and initialized as
undefined. let, const and class are hoisted but kept in something called a TDZ, which means if you try to access
them early, you would get a reference error. function declaration are hoisted and are kept in the memory, so they
would work normally if you try accessing them early */


