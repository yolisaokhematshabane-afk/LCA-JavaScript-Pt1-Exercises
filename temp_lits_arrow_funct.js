//  Create a multiline string using template literals 

const my_car =`toyota`

// Create a function that uses template literals for HTML generation 
function template_literals(name){
    const html =`
    <div>
    <h1>Hello ${name}</h1>
    <p>Welcome!!</p>
    </div>`
    return html
}
console.log(template_literals("Yolisa"))

// Convert regular functions to arrow functions
//regular function
function add(a, b){
    return a + b

////converting to arrow function

    const add = (a, b) => a + b
}

console.log(add(5, 8))

//Use arrow functions with array methods
const letters = ["a", "b", "c", "d", "e", "f", "g", "e","f","g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s","t", "u", "v", "w", "x", "y", "z"].forEach(letters=>console.log(letters))