const person = {
  name: "David",
  age: 25,
  profession: "webdev",
  salary: 25000,
  married: true,
  "fav places": ["viena", "salazburg", "halstad"],
};
person.salary = 30000;
person["age"] = 33;
person["fav places"] = ["london", "paris", "new york"];
console.log(person);
