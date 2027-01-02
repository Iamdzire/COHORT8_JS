/* fetch is an async function in which we can pass in a relative/absolute file path or URL path as an argument */

/* const rawText = argument => new Promise((resolve, reject) => resolve(argument.text()))
const parse = argument => JSON.parse(argument)
const onSuccess = argument => console.log(argument)
const onFailure = argument => console.log(argument)

fetch('./person.json')
                        .then(rawText)
                        .then(parse)
                        .then(onSuccess, onFailure) */

// Same As Writing

fetch('./person.json')
                        .then(response => response.json()) /* .json() handles that async process of waiting
                        for the JSON text. Also parses the text and returns a promise */
                        .then(value => console.log(value))
                        .catch(error => console.error(error))