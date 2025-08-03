const address = "ontario";
const part = address.slice(0, 4);
console.log(part);

const sentence = "a good and hard working person";
// console.log(sentence.split(" "));
console.log(sentence.split("a"));

const friendsStr = "John,Ron,Luke,Aaron";
const friends = friendsStr.split(",");
console.log(friends);

const realFriends = ["John", "Ron", "Luke", "Aaron"];
console.log(realFriends.join("-"));
