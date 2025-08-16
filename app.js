// // Q1. Write a program that takes a character (number or string) in a variable & checks whether the given input is a number, uppercase letter or lower case letter. (Hint: ASCII codes:- A=65, Z=90, a=97, z=122).


// // Take input from the user
// var char = prompt("Enter a single character:");

// // Get ASCII code of the character
// let ascii = char.charCodeAt(0);

// // Check if it is a number
// if (ascii >= 48 && ascii <= 57) {
//     console.log("The input is a number.");
// }
// // Check if it is an uppercase letter
// else if (ascii >= 65 && ascii <= 90) {
//     console.log("The input is an uppercase letter.");
// }
// // Check if it is a lowercase letter
// else if (ascii >= 97 && ascii <= 122) {
//     console.log("The input is a lowercase letter.");
// }
// // Otherwise
// else {
//     console.log("The input is neither a number nor a letter.");
// }


// // Q2. Write a JavaScript program that accept two integers and display the larger. Also show if the two integers are equal.

// // User se do numbers lena
// let num1 = parseInt(prompt("Pehla number daalein:"));
// let num2 = parseInt(prompt("Dusra number daalein:"));

// // Compare karna
// if (num1 > num2) {
//     console.log(num1 + " bada number hai.");
// } 
// else if (num2 > num1) {
//     console.log(num2 + " bada number hai.");
// } 
// else {
//     console.log("Dono numbers barabar hain.");
// }

// // Q3. Write a program that takes input a number from user & state whether the number is positive, negative or zero.

// // User se number lena
// let num = parseFloat(prompt("Koi number daalein:"));

// // Check karna
// if (num > 0) {
//     console.log("Number positive hai.");
// } 
// else if (num < 0) {
//     console.log("Number negative hai.");
// } 
// else {
//     console.log("Number zero hai.");
// }

// // Q4. Write a program that takes a character (i.e. string of length 1) and returns true if it is a vowel, false otherwise

// // User se ek character lena
// var char = prompt("Koi ek character daalein:").toLowerCase();

// // Check karna ki vowel hai ya nahi
// if (char.length === 1) {
//     if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//         console.log(true); // vowel hai
//     } else {
//         console.log(false); // vowel nahi hai
//     }
// } else {
//     console.log("Kripya sirf ek character daalein.");
// }


// // 5. Write a program that
// // a. Store correct password in a JS variable.
// // b.  Asks user to enter his/her password
// // c.  Validate the two passwords:
// // i.    Check if user has entered password. If not, then give message “ Please enter your password”
// // ii.    Check if both passwords are same. If they are same, show message “Correct! The password you entered matches the original password”. Show “Incorrect password” otherwise.

// // (a) Sahi password store karna
// let correctPassword = "Secret123";

// // (b) User se password lena
// let userInput = prompt("Apna password daalein:");

// // (c) Validation
// if (userInput === null || userInput.trim() === "") {
//     // (i) Agar user ne kuch bhi nahi dala
//     console.log("Please enter your password");
// } else if (userInput === correctPassword) {
//     // (ii) Dono passwords same hain
//     console.log("Correct! The password you entered matches the original password");
// } else {
//     // Password galat hai
//     console.log("Incorrect password");
// }


// // Q6. This if/else statement does not work. Try to fix it:
// // var greeting;
// // var hour = 13;
// // if (hour < 18) {
// // greeting = "Good day";
// // else
// // greeting = "Good evening";
// // }


// var greeting;
// var hour = 13;

// if (hour < 18) {
//     greeting = "Good day";
// } else {
//     greeting = "Good evening";
// }

// console.log(greeting);


// // Q7. Write a program that takes time as input from user in 24 hours clock format like: 1900 = 7pm. Implement the following case using if, else & else if statements


// // Input (example: "1900")
// let input = prompt("Time in 24-hour format (e.g., 1900):");

// // Basic validation
// if (!input || input.length !== 4 || isNaN(input)) {
//     console.log("Invalid input. Please enter time as 4 digits like 0900 or 1900.");
// } else {
//     let hour = parseInt(input.slice(0, 2), 10);
//     let minute = parseInt(input.slice(2), 10);

//     if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
//         console.log("Invalid time. Hour must be 00–23 and minutes 00–59.");
//     } else {
//         // Convert to 12-hour format
//         let period = hour < 12 ? "AM" : "PM";
//         let hour12 = hour % 12;
//         if (hour12 === 0) hour12 = 12; // midnight/noon correction
//         let minuteStr = minute.toString().padStart(2, "0");

//         // Determine greeting
//         let greeting;
//         if (hour >= 0 && hour < 12) {
//             greeting = "Good morning";
//         } else if (hour >= 12 && hour < 17) {
//             greeting = "Good afternoon";
//         } else if (hour >= 17 && hour < 21) {
//             greeting = "Good evening";
//         } else {
//             greeting = "Good night";
//         }

//         console.log(`${greeting}! The time is ${hour12}:${minuteStr} ${period}.`);
//     }
// }