const person = {
  name: "David",
  age: 25,
  profession: "webdev",
  salary: 25000,
  married: true,
  "fav places": ["viena", "salazburg", "halstad"],
};
console.log(person);
console.log(person.profession);
const income = person.salary;
console.log(income);
console.log(person["age"]);
const boys = person["age"];
console.log(boys);
console.log(person["fav places"]);
