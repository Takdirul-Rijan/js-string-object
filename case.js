const school = "Raj UK Uttara Model School";
console.log(school);
console.log(school.toLowerCase());
console.log(school.toUpperCase());

const subject = "Chemistry";
const book = "chemistry";

if (subject.toLowerCase() === book.toLowerCase()) {
  console.log("Reading book");
} else {
  console.log("No reading");
}

const drink = "water";
const liquid = "water   ";
if (drink.trim() === liquid.trim()) {
  console.log("Drink it");
} else {
  console.log("Avoid");
}
