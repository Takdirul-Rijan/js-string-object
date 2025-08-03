// Task-1
// Count how many times a string has the letter a
// const str = "Javascript is a fantastic language";
// let count = 0;
// for (let i = 0; i < str.length; i++) {
//   if (str[i].toLowerCase() === "a") {
//     count++;
//   }
// }
// console.log("The string has the letter a " + count + " times");

// Task-2:
// Count how many times a string has the letter a or A
// const str = "Javascript is A fantastic language";
// let lowercaseCount = 0;
// let uppercaseCount = 0;
// for (let i = 0; i < str.length; i++) {
//   if (str[i] === "a") {
//     lowercaseCount++;
//   } else if (str[i] === "A") {
//     uppercaseCount++;
//   }
// }

// console.log("The string has the letter a " + lowercaseCount + " times");
// console.log("The string has the letter A " + uppercaseCount + " times");

// Task-3:
// Check whether a string contains all the vowels a, e, i, o, u

// const str = "JavaScript is a unique code language".toLowerCase();
// if (
//   str.includes("a") &&
//   str.includes("e") &&
//   str.includes("i") &&
//   str.includes("o") &&
//   str.includes("u")
// ) {
//   console.log("The string contains all the vowels.");
// } else {
//   console.log("The string does not  contain all the vowels.");
// }

// Task-4:
// If a given string has either x, replace x by y. if the given string has X, replace it by Y.

// let str = "XxXx hello xXxX world";

// str = str.replaceAll("x", "y");
// str = str.replaceAll("X", "Y");
// console.log(str);

// Task-5:
// Capitalize Every first Letter of each word in a String

const str = "Javascript is a fantastic language";
let words = str.split(" ");
for (let i = 0; i < words.length; i++) {
  words[i] = words[i][0].toUpperCase() + words[i].slice(1);
}
console.log(words.join(" "));
