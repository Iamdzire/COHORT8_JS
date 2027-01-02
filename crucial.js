const me = {
    talk(){
        return "Talking"
    }
}

console.log(me.talk())
const me2 = () => "Listening"
me.talk = me2
console.log(me.talk())

console.log(me)

const you = {
    talk(){
        return "Talking"
    }
}
console.log(you.talk())

const they = {
    talk(){
        return "Talking"
    }
}
console.log(they.talk())

/* This idea of repeating code is bad as a developer. Hence the idea of "inheritance" */

/* Note: Datatypes are divided into two in javascript; primitive and objects

- primitive: These are datatypes in which properties cannot be added to or removed from e.g 
string, number, boolean, undefined, null etc.

- object: These are datatypes in which properties can be added to or removed from e.g
basic-object {}, array [], function().

Note: Javascript has built-in constructor function for different datatypes e.g
- Function(): For creating functions
- Object(): For creating objects
- Array(): For creating arrays
- -String(): For creating strings etc.

Theres something called the .prototype property which javascript usually attaches to constructor
functions and they usually carry functions which instances inherit as their "__proto__"

Now, when a variables like basic-object is created in javascript, a "__proto__" property is attached to
it and it points to Object.prototype(which carries methods the object would be able to carry out).
So therefore, when a basic-object is created, it has a proto which points to Object.prototype.

Now because arrays are also objects, when they are created, their proto, points to Array.prototype
which also has a proto that points to Object.prototype

Now, for non-primitive datatypes like strings, because they aren't objects, they can't have a proto property
which would allow them point to String.prototype. Javascript does something called "autoboxing",
which would allow behave like objects basically, which means they would have a proto property
which would point to String.prototype, and that String.prototype would also have a proto pointing to Object.prototype */

/* Now back to business */

// Ways to create object that inherit from each other

/* If i wanted different object to inherit from a single created object without duplicating code, there are different ways
to go about it
- Object.create()
- Object.setPrototypeOf() */

const cloth = {
    function(){
        return "Looking good"
    },
    color: "Pink",
    quality: "High",
    size: "XXL"
}

const inherit = Object.create(cloth)
inherit.something = "anything"
/* This new object that we created is going to inherit from cloth object(which only has a proto
pointing to Object.prototype). What this means is that the new object is going to build a proto ontop of
the proto its inheriting from, and that proto is going to point to the object properties */
console.log(inherit)
console.log(inherit.function()) // Looking good
/* function() is a property of it's proto and not it's direct property, thats why when we log inherit,
it shows as an empty object(but not really empty) because it has no direct property, but has a proto
property pointing to the properties the object it is inheriting from has */
console.log(inherit.__proto__.__proto__ === cloth.__proto__) //true

const inheritx2 = {}
Object.setPrototypeOf(inheritx2, inherit)
inheritx2.color = "red"

console.log(inheritx2)
console.log(inheritx2.color)
/* Same as before, inheritx2 inherits from inherits, which means inherit  properties goes into
inheritx2 proto. Now inherit also inherits from cloth, which means cloth properties goes into
inherit proto */
cloth.quality = "low"
console.log(inheritx2.quality)
/* Now see that once we change the code from the root, it changes everywhere */
inherit.__proto__.size = "small"
console.log(inheritx2.size) // small

/* Its just like it's in a chain, when you change one thing somewhere, it changes everywhere */

// Inheritance for classes

function Person(name, age, height) { // constructor function
    this.name = name
    this.age = age
    this.height = height
} 
Person.prototype.talk = () => "Talking"

/* This is same as writing
class Person {
    talk(){
        return "Talking"
    }
        constructor (name, age, height) {
            this.name = name
            this.age = age
            this.height = height
        }
}
*/

/* when a constructor function is created, javascript attaches an empty object of .prototype to
it, also know that this empty object has a constructor reference and a because its an object, its going to have
a proto pointing to Object.prototype. Therefore, person.prototype is going to have:
talk: () => "Talking"
constructor: class Person
__proto__: Object.prototype */

console.log(Person.prototype)
console.log(Person.__proto__)

/*Also that constructor function, since it is a function, is also going to have its own "__proto__"
property pointing to Function.prototype, which also has a proto pointing to Object.prototype */


const chigo = new Person("Chigo", 22, "6`8")
console.log(chigo)

/* Now we usually put the "this" keyword inside the constructor function to add direct properties
to the object that would be doing the inheriting. Therefore chigo would have direct properties
of name and age and these won't be in the proto */

const chigoSon = Object.create(chigo)
console.log(chigoSon)

/* So chigoSon is going to have a proto that points to the objects of chigo(name, age, height)
which is going to have a proto that points to Person.prototype which is going to have a proto that
points to Object.prototype */

class Human {
    walk(){
        return "I can walk"
    }
    talk(){
        return "I can talk"
    }
    constructor (height, color) {
        this.height = height
        this.color = color
    }
}

class SuperHuman extends Human {
    jumpHigh(){
        return "I got vertical"
    }
    fly(){
        return "I can fly"
    }
}

const augustine = new SuperHuman("6`8", "dark")
console.log(augustine)

/* When you want the instance to share methods of 2 classes, we use the extend. It would throw
error if you try to share constructor of two class */


// Factory functions: Can also be used to create objects that inherit form eachother

/* These are functions that create object and RETURNS them */

const personFactory = (name, sports) => {
    return {
        talk(){
            return `Hello!! I am ${name}`
        },
        play(){
            return `I am playing ${sports}`
        }
    }
}
const ben = personFactory("ben", "football")
console.log(ben)
console.log(ben.play())

const jill = personFactory("jill", "basketball")
console.log(jill)
console.log(jill.play())

/* So here, it inherits it's properties directly(no proto created this time around) and since it is an
object, it is going to have a proto pointing to Object.prototype */

// "this" keyword

console.log(this) // when accessed globally(outside a function), gives the window object

function talk() {
    return this
}

const dele = {
    name: "chigo",
    talk
}

console.log(dele.talk())

/* When used inside a function(normal, factory, constructor), "this" is usually whats at the
left side of the function invocation.
log of dele.talk() returns "this", which is dele, so log of dele.talk() returns dele object */

console.log(talk())

console.log(window.talk())

/* If there is nothing on the left of the function invocation, it logs to window object, which
means if there is nothing on the left, there is an invinsible window on the left */

function speak() {
    return `I am ${this.name}`
}

const liza = {
    name: "Liza",
    speak
}

const holmes = {
    name: "Holmes",
    speak
}

console.log(liza.speak())
console.log(holmes.speak())

/* There's are ways to sneak in a particular object to become "this", which is by using the
bind method, or call method, or apply method(calls automatically, but you have to put the
argument in an array(thats if the function has parameters that require argument)) */

const lizaSpeak = speak.bind(liza)
console.log(lizaSpeak()) // It is a method, so we invoke/call it

console.log(speak.call(holmes)) // This would call it automatically

/* Also what if the function that the "this" is under had parameters */

function speed(drunk, speed) {
    if(drunk){
        if(speed <= 150 && speed > 100){
            return `${this.name} is overspeeding`
        }
        if(speed <= 100 && speed > 45){
            return `${this.name} is driving fast`
        }
        if(speed <= 45){
            return `${this.name} is not driving fast`
        }
        else{
            return `${this.name} is drunk and probably gonna kill himself`
        }
    }
    
    if(!drunk){
        if(speed <= 150 && speed > 100){
            return `${this.name} is being very irresponsible`
        }
        if(speed <= 100 && speed > 45){
            return `${this.name} is driving too fast`
        }
        if(speed <= 45){
            return `${this.name} is not driving at a too crazy speed`
        }
        else{
            return `${this.name} is probably gonna kill himself`
        }
    }
}

const license = {
    name: "Chigo"
}

console.log(speed.call(license, true, 1000))
console.log(speed.call(license, false, 100))
console.log(speed.bind(license, true, 12)())
console.log(speed.apply(license, [false, 50]))




/* Note: In javascript, primitive datatypes(string, number, boolean, undefined, null), are assigned
by value, while objects(object, array, function, date, regex) are assigned by refferences. What
this simply means is that objects are built from scratch and their variables point to the location
of the object in memory, not the object itself. Thats why */

const a = 1
const b = 1

console.log(a === b) // true

const c = [1]
const d = [1]

console.log(c === d) // false

let e = 5 // e = value
let f = e // f = that same value(5)
console.log(f) // 5

e = 7 // e gets changed to 7
console.log(f) // f stays at 5

let g = {name: "Chigo"} // Built a reference
let h = g // declared h that to be of that reference
console.log(h) // {name: "Chigo"}

g.name =  "Emmanuel" // Changed a property in that reference
console.log(h) // {name: "Emmanuel"}  still same reference

g = {name: "George"} // reference changed
console.log(h) // {name: "Emmanuel"}  h still has the old reference

h = g // reassigned h to the new reference
console.log(h) // {name: "George"} h now has the new reference