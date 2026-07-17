//  Part 1: Coding Questions 

// 1. Convert string to number and add 7
const strNum = "123";
const result1 = Number(strNum) + 7; 

// 2. Check for falsy value
function checkFalsy(val) {
    if (!val) return "Invalid";
}

// 3. Loop 1 to 10 skipping evens
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    console.log(i);
}

// 4. Filter even numbers
const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(num => num % 2 === 0);

// 5. Merge arrays using spread operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const mergedArr = [...arr1, ...arr2];

// 6. Day of the week switch statement
function getDayName(dayNum) {
    switch (dayNum) {
        case 1: return "Sunday";
        case 2: return "Monday";
        case 3: return "Tuesday";
        case 4: return "Wednesday";
        case 5: return "Thursday";
        case 6: return "Friday";
        case 7: return "Saturday";
        default: return "Invalid day";
    }
}

// 7. Map string lengths
const strings = ["a", "ab", "abc"];
const lengths = strings.map(str => str.length);

// 8. Divisible by 3 and 5
function isDivisibleByThreeAndFive(num) {
    return (num % 3 === 0 && num % 5 === 0) ? "Divisible by both" : "Not divisible by both";
}

// 9. Arrow function for square
const square = num => num * num;

// 10. Object destructuring
function formatPerson(person) {
    const { name, age } = person;
    return `${name} is ${age} years old`;
}

// 11. Rest parameters sum
function sumAll(...args) {
    return args.reduce((acc, curr) => acc + curr, 0);
}

// 12. Promise resolving after 3 seconds
function delaySuccess() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}

// 13. Find largest number
function findMax(arr) {
    return Math.max(...arr);
}

// 14. Get object keys
function getKeys(obj) {
    return Object.keys(obj);
}

// 15. Split string into words
function splitWords(str) {
    return str.split(" ");
}