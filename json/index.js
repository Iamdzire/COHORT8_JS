/* JSON(javascript object notation) is a data-interchange format used for exchanging data between
a server and a web application/client */

/* JSON file: can be {key: value} or [value1, value2, value3] */

/*
JSON.stringify(): convert JS object to a JSON string
JSON.parse(): convert a JSON string to a JS object(reverse of JSON.stringify())
*/

// JSON.stringify()
const names = ["Spongebob", "Patrick", "Squidward", "Sandy"]

const namesString = JSON.stringify(names)

console.log(names) // Array

console.log(namesString) // String

const person = {
    "name": "Spongebob",
    "age": 30,
    "isEmployed": true,
    "hobbies": ["Jellyfishing", "Karate", "Cooking"]
}

console.log(person)

const personString = JSON.stringify(person)
console.log(personString)

const people = [{
    "name": "Spongebob",
    "age": 30,
    "isEmployed": true
},
{
    "name": "Patrick",
    "age": 34,
    "isEmployed": false
},
{
    "name": "Squidward",
    "age": 50,
    "isEmployed": true
},
{
    "name": "Sandy",
    "age": 27,
    "isEmployed": false
}]

console.log(people)

const peopleString = JSON.stringify(people)

console.log(peopleString)

// JSON.parse()
const namesParse = JSON.parse(namesString)

console.log(namesParse)

const personParse = JSON.parse(personString)

console.log(personParse)

const peopleParse = JSON.parse(peopleString)

console.log(peopleParse)