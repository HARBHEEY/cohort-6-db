//default
const hi = require('./eng');

//named
const {add, subtract} = require('./function');


hi();
console.log(add(5, 3)); // Output: 8
console.log(subtract(10, 4)); // Output: 2