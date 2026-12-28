// Arithmetic operators

let num1 = 30;
let num2 = 10;

console.log("Addition:", num1 + num2);
console.log("Subtraction:", num1 - num2);
console.log("Multiplition:", num1 * num2);
console.log("Division:", num1 / num2);

// Addition assignment

let balance = 500;
balance += 200; // Add 200 to the balance
console.log("Balance is ", balance);  // Display the new balance

// Increment operator

let count = 5;
count++  // Increase by 1
console.log("Count:", count) // display the new count

// Comparison operators



console.log("Greater than:", num1 > num2); // Greater than
console.log("Less than:", num1 < num2); // Less than
console.log("Greater or equal:", num1 >= num2); // Greater than or equal to
console.log("Less or equal:", num1 <= num2); // Less than or equal to

console.log("Equal:", num1 === num2); // Strict equality
console.log("Not equal:", num1 !== num2); // Strict inequality

//Voting checker

const age = Number(prompt("Enter your age")); // ask user for their age
if (age >= 18){
    console.log("You can vote");
}
else{
    console.log("You are too young to vote.");
}

// Grade checker

const score = Number(prompt("Enter your score")); // ask user for their score
if (score >= 70){
    console.log("Grade A");
}
else if(score >= 60){
    console.log("Grade B");
}
else if (score >= 50){
    console.log("Grade C");
}
else if (score >= 40){
    console.log("Grade D");
}
else{
    console.log("grade F");
}

// Login checker

// Store the correct login password
const correctUsername = "Ismail";
const correctUserpassword = "12345";

// collect user login details
const username = prompt('Enter your username:');
const password = prompt('Enter your password:');

// check login details
if (username === null || password === null){
    console.log('login cancelled.');
}
else if (username === correctUsername && password === correctUserpassword){
    console.log('Login successful!');
}
else{
    console.log('Incorrect username or password.');
}


// Weekend checker

let day = prompt("enter a day of the week:");

// check whether the user cancelled
if(day === null){
    console.log("Operation cancelled.");
}
else{
    // Remove extra spaces and standardize capitalization
    day = day.trim().toLowerCase();
    
    // Check weekend
    if(day === "saturday" || day === "sunday"){
        console.log("It is the weekend");
    }
    else if(day ===""){
        console.log("Please enter a day.")
    }
    else{
        console.log("It is a weekday")
    }
}

// Not operator
let isAvailable = true; // create a boolean variable
console.log("Original:", isAvailable); // Display original value
console.log("Reversed:", !isAvailable); // Reversed the value