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

// The idea of class/constructor function: Prototypal Inheritance

/* class Person {
    listen(){
        return "Listening"
    }
} */

/*class was added in ES6 version of javascript just to make writing of constructor functions easier */
/* This class under the hood is really just: */
function Person(){}
Person.prototype.listen = function () {
    return "Listening"
}
console.log(Person)
console.log(Person.prototype.listen())
/* In the above example, talk() was a direct object of me/you/they, but here in class, it is a
method(function under an object) under prototype */

const he = new Person()
const she = new Person()
/* All we need to get from this is that when we say new Person(), we create a new function where
the object(person.prototype) of the old function replaces the parent(function.prototype) of the newly created function. That way, when we log
he.talk, javascript searches he for a property/method talk(), it doesn't find it, then it searches the
parent of the function, which is now person.prototype and finds the method "talk()" there.

Every function has parents;
- function.prototype: first parent in the function
- object.prototype: last parent in the function */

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

/* We can see that even though the this statement is used to add property to constructor function,
The property isn't accessible to that constructor function itself, but rather it gets copied onto instances of that
constructor function and it is available for them to use. This is an important thing to know */

/* Now the fact that we won't be able to modify the code in one place and it affecte the instances
defeats the whole purpose of inheritance */

const i = new Person()
const them = new Person()

i.age = 30

console.log(i.age)
console.log(them.age)

/* The big picture in all this is that it gives a clear seperation of properties(things i have)(this)
vs behaviour/method(things i do)(prototype) */