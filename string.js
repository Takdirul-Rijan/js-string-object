// different string
const country = "Bangladesh";
const district = `new dist`;
const thana = new String("mirpur");
// console.log(thana);

// array - is mutable means element can change
const numbers = [34, 23, 78, 2, 56, 6, 7, 78];
// console.log(numbers.length);
// console.log(numbers[0]);

const capital = "dhaka";
console.log(capital.length); // works like array
console.log(capital[1]); // works like array
capital[2] = "g"; // not work like array because string is immutable(not changeable of element)
console.log(capital);
