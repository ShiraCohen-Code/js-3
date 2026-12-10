// א1
function capitalize(word) {
    // להחזיר את המילה עם אות ראשונה גדולה: "hello" -> "Hello"
    return word.charAt(0).toUpperCase() + word.slice(1);
}
console.log(capitalize("hello"));


function reverseText(text) {
  // להחזיר את הטקסט הפוך: "shalom" -> "molahs"
    let result = "";
    for (let letter of text) {
        result = letter + result;
    }
    return result;
}
console.log(reverseText("shalom"));


function getUserName(email) {
    // להחזיר את החלק שלפני ה-@: "Rachel.Cohen@Mail.com" -> "rachel.cohen"
    return email.slice(0, email.indexOf("@")).toLowerCase();
}
console.log(getUserName("Rachel.Cohen@Mail.com"));