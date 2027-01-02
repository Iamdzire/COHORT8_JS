/* fetch is an async function in which we can pass in a relative/absolute file path or URL path as an argument
along side another argument(object(method/options))
It is used for making HTTP requests to fetch resources(JSON style, images, files)

syntax: fetch(url, {options}/{method: "GET" by default}) */

/* const rawText = argument => new Promise((resolve, reject) => resolve(argument.text()))
const parse = argument => JSON.parse(argument)
const onSuccess = argument => console.log(argument)
const onFailure = argument => console.log(argument)

fetch('./person.json')
                        .then(rawText)
                        .then(parse)
                        .then(onSuccess, onFailure) */

// Same As Writing

fetch('./person.json') // This just gives the response object(status: 200, ok: true, body: ReadableStream)
                        .then(response => new Promise((resolve, reject) => resolve(response.json()))) /* .json() is a method(stream reader) in the response object.
                        It combines the async method of text()(also a stream readerin response object: to read the stream in body object
                        and convert it to readable text/string) and parses the text to actual JS object and returns a promise */
                        .then(value => console.log(value))
                        .catch(error => console.error(error))


fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
                        .then(argument => new Promise((resolve, reject) => resolve(argument.text())))
                        .then(argument => JSON.parse(argument))
                        .then(response => console.log(response))
                        .catch(error => console.error(error))


fetch('https://pokeapi.co/api/v2/pokemon/spongebob') /* Even if the resource isn't located, the promise is still resolved */
                        .then(argument => {
                            if(!argument.ok){
                                throw new Error('Could not fetch resource')
                            }
                            return new Promise((resolve, reject) => resolve(argument.text()))
                        }
                            )
                        .then(argument => JSON.parse(argument))
                        .then(response => console.log(response))
                        .catch(error => console.error(error))


// Using async/await

const getData = async () => {
    try{
        const pokemonName = document.querySelector("#pokemon-name").value.toLowerCase()
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
        if(!response.ok){
            throw new Error('Could not fetch resource')
        }
        const value = await response.text()
        const parsedValue = JSON.parse(value)
        console.log(parsedValue)

        const pokemonSprite = parsedValue.sprites.front_default
        const imgElement = document.querySelector('#pokemon-sprite')

        imgElement.src = pokemonSprite
        imgElement.style.display = "block"
    }catch(error){
        console.error(error)
    }
}