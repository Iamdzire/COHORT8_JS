// Async javascript: This basically means the code wont run using javascript line by line method

const orderPizza = callback => {
    setTimeout(() => { 
        const food = "pizza"
        callback(food)
    }, 5000)
}
const pizzaReady = food => console.log(`Eat the ${food}`)

orderPizza(pizzaReady)
console.log("Fetching the remote")

/** Quick explanation to the code above: This simply shows how callback functions can be used to control asynchronisation.
orderPizza function first runs(in the background) even though it would take 5 seconds to run,
after 5 seconds, the callback function is put in something called a task queue. The event loop checks the callstack to see
if it is empty. If empty, the event loop sends the callback from the task queue into the
callstack, then pizzaReady would run next(in javascript).
Thats why the terminal would print "Eat the pizza" after 5 seconds.
 */

const testing = test => {
    const fruit = "apple"
    test(fruit)
}
const getFruit = fruit => console.log(`I love ${fruit}`)
testing(getFruit)

/** Here we can see that the testing function runs first because the terminal printed "I love apple",
because the callback has an argument gotten from theinvoked parameter of the first function
 */

// Go to Backend_Cohort8/ to continue async js and promises
