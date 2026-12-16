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

/* This idea of repeating code is bad, becaust if there is a bug in the code, you have to change it everywhere */

// The idea of class/constructor function: Prototypal/property Inheritance

/* class Person {
    listen(){
        return "Listening"
    }
} */

/*class was added in ES6 version of javascript just to make writing of constructor functions/prototypes easier */
/* This class under the hood is really just: */
function Person(){}
Person.prototype.listen = function () {
    return "Listening"
}

/* It is important to know that the moment you declare a standard function(or class),
javascript creates an empty object in memory and saves it on that function under
the property name .prototype 
e.g
function sayHi () {
console.log("Hi!")
}
javascript already created sayHi.prototype which logs to {}
The empty object also has a constructor reference */

console.log(Person)
console.log(Person.prototype.listen())
/* In the above example, talk() was a direct object of me/you/they, but here in class, it is a
method(function under an object) under Person.prototype */

const he = new Person()
const she = new Person()
/* All we need to get from this is that when we say new Person(), the new keyword does 4 things;
- creates an empty object {}
- links that empty object to Person.prototype
- sets "this"(from what ever is in our constructor) to point to that new object
- returns the finished object

while the Person(): This invokes and runs our constructor function to initialize and populate
the new object with its specific data using the "this" keyword. If we used class and there is no constructor function in
in it person() runs a built-in empty function
 */

console.log(he.listen())
console.log(she.listen())

console.log(he)

Person.prototype.listen = () => "listening slow"

console.log(Person.prototype.listen())

console.log(he.listen())
console.log(she.listen())
console.log(she.__proto__ === Person.prototype) //true

/* Notice how he and she inherits Person.prototype */

// this property
function Person () {
    this.age = 22
}
console.log(Person.age) // undefined

/* We can see that even though the "this" statement is used as property for the constructor function,
The property isn't accessible to that constructor function itself, but rather it gets copied onto instances of that
constructor function and it is available for them to use. This is an important thing to know */

/* Now the fact that we won't be able to modify the code in one place and it affects the instances
defeats the whole purpose of inheritance */

const i = new Person()
const them = new Person()

i.age = 30

console.log(i.age)
console.log(them.age)

/* The big picture in all this is that it gives a clear seperation of properties(things i have)(this)
vs behaviour/method(things i do)(prototype) */

// extends

/* When one class extends another, javascript links their .prototype object together in a multi-step
chain so the child object/instance can borrow methods from both */
/* Basically, we can make the instance share methods of the extended class */

class Human {
    talk(){
        return "Talking"
    }
    read(){
        return "Reading"
    }
    constructor(name){
        this.name = name
    }
}

const chigo = new Human("Uchendu Chigozie")
console.log(chigo)
console.log(chigo.talk())
console.log(chigo.read())
console.log(chigo.name)

class SuperHuman extends Human {
    fly(){
        return "Flying"
    }
}

const emma = new SuperHuman()
console.log(emma.fly())
console.log(emma.talk())
console.log(emma.read())

/* We can see from this that the SuperHuman class only has fly, but its instance(emma)
has methods of the extended class */

// Inheritance for pure objects

const house = {
    relax(){
        return "Relaxing"
    },
    chair: "white"
}

const jacob = Object.create(house)
console.log(jacob)
console.log(jacob.relax())
console.log(jacob.chair)

house.relax = () => "Sweet relaxation"
console.log(house.relax())
console.log(jacob.relax())

/* There's another way we can use pure object to create template for inheritance */

const routine = {
    dance(){
        return "Dancing"
    },
    exercise(){
        return "Working-out"
    },
    anything: "something"
}

const ade = {}
Object.setPrototypeOf(ade, routine) // first parameter is the instance, while the second parameter is where you are inheriting from

console.log(ade.dance())
console.log(ade.exercise())
console.log(ade.anything)