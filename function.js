//named exports means we can export multiple functions or variables from a module, 
// and we can import them using their names in other files. This allows for more flexibility and organization in our code, 
// as we can choose which specific functions or variables to import without having to import the entire module.
function add(a, b) {
    return a + b
}

function subtract(a, b) {
    return a - b
}

module.exports = {add, subtract};