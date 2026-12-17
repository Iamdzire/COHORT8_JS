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

/* If i wanted different object to inherit from a single created object without duplicating code, there are different ways
to go about it */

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

const inheritx2 = Object.create(inherit)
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

function Person() {} // constructor function
Person.prototype.talk = () => "Talking"

/* This is same as writing
class Person {
    talk(){
        return "Talking"
    }
}
*/

/* when a constructor function is created, javascript attaches an empty object of .prototype to
it, also know that this empty object has a constructor reference. Therefore, person.prototype is going to have:
talk: () => "Talking"
constructor: class Person */


const chigo = new Person()
console.log(chigo)