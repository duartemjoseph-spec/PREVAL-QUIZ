// 1. Array to store the restaurant choices
let dinnerOptions = [];

// 2. "Add to Menu" Button
document.getElementById('addBtn').addEventListener('click', () => {
    // Get the text from the box
    let input = document.getElementById('foodInput');
    let food = input.value;

    if (food) {
        // Add to array
        dinnerOptions.push(food);
        
        // Clear the box
        input.value = "";
        
        console.log("Menu updated:", dinnerOptions);
    } 
});

// 3. "Feed Me!" Button
document.getElementById('decideBtn').addEventListener('click', () => {
    let display = document.getElementById('resultDisplay');

    if (dinnerOptions.length > 0) {
        // Generate a random index
        let randomIndex = Math.floor(Math.random() * dinnerOptions.length);
        
        // Display the winner
        display.innerText = dinnerOptions[randomIndex];
    } 
});