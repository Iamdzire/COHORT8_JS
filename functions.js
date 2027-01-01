/** Functions: A function is a block of code that you write once and can run as many times as you want. This is the syntax
 * function functionName(parameter){
 * code to run when you call the function
 * } */

/** function declaration are of two types
 * - Name function (function)
 * - Arrow function (=>) */



function sayHello(){
    console.log("Hello, everyone!")
}
sayHello();

//function with parameter

function greet(name){
    console.log(`welcome, ${name}!`)
}
greet("Chigozie");

function welcome(name){
    console.log(`welcome to class MR/MISS/MRS ${name}`)
}
welcome("Esther")

/** "return" keyword is used to send the result of a function
 *  Any code after the "return" keyword would be ignored */

// Static Function

function add(){
    let x = 4;
    let y = 5;
    return x + y
}
console.log(add())

// Dynamic Function

function addition(x, y){
    return x + y
}
console.log(addition(2, 3))



function ageCheck(age){
    if(age <= 18){
        return "PLEASE GET OUT!!! YOU ARE UNDERAGED"
    }else{
        return "BUY ONE BOTTLE FOR ME EGBON!!"
    }
}
let estherAge = ageCheck(20)
console.log(estherAge)

function baloonGame(luckyNum){
    if(luckyNum === 4){
        return "CONGRATULATIONS!!!"
    }else{
        return "TRY AGAIN!!!"
    }
}
let whatYouGot = baloonGame(5)
console.log(whatYouGot)


/** Scope
 * - Global Scope: variables declared outside a function which can be accessed by any function
 * - Function Scope: variables declared inside a function, and can be accessed by only that function
 * - Block Scope: variables declared inside a block(if, else, loops etc), and can be accessed by only that block

var is function scoped, while let and const are block scoped */

function studentScore(score){
    if(score >= 70){
        return "A"
    }else if(score >= 50){
        return "B"
    }else{
        return "F"
    }
}
let yourScore = studentScore(66)
console.log(yourScore)

// Arrow Function and Function Expression

const minus = (num) =>{
    return num - 50
}
let result = minus(75)
console.log(result)

/* When using the arrow function for just one parameter, you can remove the parenthesis around the parameter. 
 - Also, when using the arrow function for just one line of code, you can remove the curly braces and the "return" keyword. */

const haller = name => `Hello, ${name} !`
console.log(haller("Chigozie"))

const sayHi = () => console.log("Hi, there!")
sayHi()

const showArtist = name => `I love listening to ${name}`
console.log(showArtist("burnaBoy"))

// Callback function: They are functions you pass into another function to be used later by the first function.

const sayName = name => `My name is ${name}`
const useCallBack = myNameIs => myNameIs("Asake")
console.log(useCallBack(sayName))

/* Notice how we don't invoke sayname. This is known as function referencing, and you do that
when copying functions, comparing, reassigning functions or when they are used as callbacks,
because when you invoke a function, you are passing in the return value */

const double = number => number * 2
const run = multiplication => multiplication(15)
console.log(run(double))

const showMessage = message => message
const execute = callBack => callBack(`I am learning callbacks`)
console.log(execute(showMessage))

// In the above examples, we can say that sayName, double and showMessage are the callback functions passed into another function.

/* Whenever a functions parameter is invoked with an argument, it means we are passing the
argument on to the callback function */

/* Async js 
Javascript runs code in a particular manner(from top to bottom), hence making it synchronous.
The entire idea around asynchronization comes from the idea that it disobeys that pattern.
Now javascript doesn't handle asynchronous code like set timeouts, event listeners, fetching etc,
they run in the background, hence making it asynchronous.
When javascript sees codes like this, it skips it and continues on with it synchronous pattern.
Now because that async process doesn't run in javascript, we need a way to tell us that that async
process is finished, which is why we give them callback functions which javascript can handle to tell us 
that async process has finished, or maybe something went wrong to catch the error*/

/* Background process: Now when javascript sees async processes, it hands it over to the background,
when that process has finished running, the callback function attached to that async process is put
in something called a task queue. There is also something called an event loop which watches 2
things(callstack and task queue). Now it would only send the callback function into javascript to run
once it sees that javascript callstack is empty */

/* 2 ways of handling async functions:
- callbacks
- promises: 3 ways of handling promises(.then & .catch, async/await, async handler) */


const orderPizza = callback => {
    setTimeout(() => { 
        const food = "pizza"
        callback(food)
    }, 5000)
}
const pizzaReady = food => console.log(`Eat the ${food}`)

orderPizza(pizzaReady)
console.log("Fetching the remote")


const testing = test => {
    test("Banana")
}
const getFruit = fruit => console.log(`I love ${fruit}`)

testing(getFruit)