const firstName = "Aaditya";
const lastName = "Adhikari";
const city = "Morang";
console.log(firstName + " " + lastName + " lives in " + city + ".");
console.log(`${firstName} ${lastName} lives in ${city}.`);
const fullName = firstName + " " + lastName;
console.log("Full name length:", fullName.length);
const doubleQuote = "Hello JavaScript";
const singleQuote = 'Hello JavaScript';
const backtickQuote = `Hello JavaScript`;

console.log(typeof doubleQuote);
console.log(typeof singleQuote);
console.log(typeof backtickQuote);
let message = "Welcome";
message += " to";
message += " Techspire";

console.log(message);

console.log("10" + 5);
console.log("10" - 5);
console.log(Number("10") + 5);

const studentName = "Aaditya Adhikari";
const rollNumber = TSCAA181083;
const semester = "I";
const college = "Techspire";

console.log(
    `Name: ${studentName} | Roll No: ${rollNumber} | Semester: ${semester} | College: ${college}`
);

const itemName = "Notebook";
const itemPrice = 150;

console.log(`You bought a ${itemName} for Rs. ${itemPrice}`);

console.log(`Price after delivery: Rs. ${itemPrice + 20}`);

console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());
