// Define an asynchronous function
async function fetchData(url) {
    try {
        // Fetch data from the provided URL
        let response = await fetch(url);

        // Check if the response is okay
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        // Parse the JSON data
        let data = await response.json();

        // Return the parsed data
        return data;
    } catch (error) {
        // Handle any errors that occur during the fetch
        console.error('There was a problem with the fetch operation:', error);
    }
}

// Call the asynchronous function and log the result
async function main() {
    try {
        const data = await fetchData('https://api.example.com/data');
        console.log(data);
    } catch (error) {
        console.error('Error:', error);
    }
}

// Execute the main function
main();
