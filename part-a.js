// א1
// function capitalize(word) {
//     // להחזיר את המילה עם אות ראשונה גדולה: "hello" -> "Hello"
//     return word.charAt(0).toUpperCase() + word.slice(1);
// }
// console.log(capitalize("hello"));


// function reverseText(text) {
//   // להחזיר את הטקסט הפוך: "shalom" -> "molahs"
//     let result = "";
//     for (let letter of text) {
//         result = letter + result;
//     }
//     return result;
// }
// console.log(reverseText("shalom"));


// function getUserName(email) {
//     // להחזיר את החלק שלפני ה-@: "Rachel.Cohen@Mail.com" -> "rachel.cohen"
//     return email.slice(0, email.indexOf("@")).toLowerCase();
// }
// console.log(getUserName("Rachel.Cohen@Mail.com"));


// א2
function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
//console.log(randomBetween(1, 6));

let highest = -Infinity, lowest = Infinity, sum = 0;
for (let i = 1; i <= 5; i++) {
    let roll = randomBetween(1, 6);
    console.log(roll);
    highest = Math.max(highest, roll);
    lowest = Math.min(lowest, roll);
    sum += roll;
}

console.log(`הגבוה ביותר: ${highest}`);
console.log(`הנמוך ביותר: ${lowest}`);
console.log(`סכום המספרים: ${sum}`);

let avg = (sum / 5) * 100;
avg = Math.round(avg);
avg = avg / 100;
console.log(`ממוצע: ${avg}`);