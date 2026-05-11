//default export means we can only export one function or variable from a module, and we can import it using any name we choose in other files. 
// This is useful when we want to export a single main functionality from a module, and it allows for simpler imports in other files.
function hello(){
    console.log("Hello World")
}
module.exports = hello;