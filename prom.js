// Function that returns a promise
function fetchData(url) {
    return new Promise((resolve, reject) => {
        // Simulate an asynchronous operation using setTimeout
        setTimeout(() => {
            const success = true; // Change to false to simulate an error

            if (success) {
                // Resolve the promise with some data
                resolve({ message: "Data fetched successfully!", data: [1, 2, 3, 4, 5] });
            } else {
                // Reject the promise with an error message
                reject("Failed to fetch data.");
            }
        }, 2000); // Simulate a 2-second delay
    });
}

// Call the promise function and handle the result
fetchData("https://api.example.com/data")
    .then(response => {
        console.log(response.message);
        console.log("Fetched data:", response.data);
    })
    .catch(error => {
        console.error("Error:", error);
    });
