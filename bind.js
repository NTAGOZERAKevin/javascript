// Create an object with a method
const person = {
    name: "John",
    greet: function() {
        console.log(`Hello, my name is ${this.name}`);
    }
};

// Create a new function with `this` bound to the `person` object
const boundGreet = person.greet.bind(person);

// Call the new function
boundGreet(); // Output: Hello, my name is John
