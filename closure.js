// Outer function
function createCounter() {
    let count = 0; // This variable is private to the outer function

    // Inner function (closure)
    return function() {
        count++; // The inner function has access to the outer function's variables
        console.log(count);
    };
}

// Create a new counter instance
const counter = createCounter();

// Call the closure
counter(); // Output: 1
counter(); // Output: 2
counter(); // Output: 3
