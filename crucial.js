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
console.log(inherit.function())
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


const chigo = new Person("Chigo", 22, "7`8")
console.log(chigo)

/* Now we usually put the "this" keyword inside the constructor function to add direct properties
to the object that would be doing the inheriting. Therefore chigo would have direct properties
of name and age and these won't be in the proto */

const chigoSon = Object.create(chigo)
console.log(chigoSon)

/* So chigoSon is going to have a proto that points to the objects of chigo(name, age, height)
which is going to have a proto that points to Person.prototype which is going to have a proto that
points to Object.prototype */


// Factory functions: Can also be used to create objects that inherit form eachother

/* These are functions that create object and return them */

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

