// Function to double a number
function doubleNumber(number) {
    return number * 2;
}

// Applying the function to an array of numbers
let numbers = [1, 2, 3, 4, 5];
let doubledNumbers = numbers.map(doubleNumber);

// Displaying the result
console.log("Original numbers:", numbers);
console.log("Doubled numbers:", doubledNumbers);
