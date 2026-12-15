const me = {
    talk(){
        return "Talking"
    }
}

console.log(me.talk())
const me2 = () => "Listening"
me.talk() = me2()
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

// The idea of class: Inheritance

class Person {
    talk(){
        return "Listening"
    }
}
// console.log(Person)
console.log(Person.prototype.talk())
/* In the above example, talk() was a direct object of me/you/they, but here in class, it isn't */

const he = new Person()
const she = new Person()

console.log(he.talk())
console.log(she.talk())

console.log(he)

/* I will be continuing this in RunJS app */