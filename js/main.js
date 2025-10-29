// main.js - intentionally broken (missing semicolon) to test lint failure
console.log("This file is intentionally missing a semicolon")
function greet(name) {
  return `Hello, ${name}`
}
console.log(greet("Developer"))
