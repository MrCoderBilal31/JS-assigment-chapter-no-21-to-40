// Question no: 1
// Answer no : 1

var firstName = prompt("enter your fisrt name");
var lastName = prompt("enter your last name");

var fullName = firstName + " " + lastName;

alert("Asalam o walaikum" + " " + fullName );


// Question no: 2
// Answer no : 2

var mobilePhone = prompt("Apna favorite mobile phone model likhein")
var leng = mobilePhone.length;

console.log("My favorite phone is" + " " + mobilePhone);
console.log("and mobile length is" + " " + leng);

// Question no: 3
// Answer no : 3

var country = "Pakistani";
country.indexOf("n");

console.log("string: " + country );
console.log("Index of 'n': " + country.indexOf("n"));

// Question no: 4
// Answer no : 4

var hello = "Hello World";
hello.lastIndexOf("l");

console.log("String: " + hello);
console.log("Index of 'l': " + hello.lastIndexOf("l"));

// Question no: 5
// Answer no : 5

var char = "Pakistani";
char.charAt(3);

console.log("String: " + char);
console.log("Character at index 3: " + char.charAt(3));

// Question no: 6
// Answer no : 6

var firstName = prompt("enter your fisrt name");
var lastName = prompt("enter your last name");

var fullName = firstName.concat(" ", lastName);

alert("Asalam o walaikum" + " " + fullName );

// Question no: 7
// Answer no : 7

var city = "Hyderabad";
var newCity = city.replace("Hyder" , "Islam");

console.log("City: " + city);
console.log("After replacement: " + newCity);

// Question no: 8
// Answer no : 8

var massege = "Ali and Sami are best friends. They play cricket and football together."

var newMassege = massege.replaceAll("and", "&");

console.log("befor aded:" + " " + massege );
console.log("after aded:" + " " + newMassege);


// Question no: 9
// Answer no : 9

var str = "472";
var newStr = Number(str);

console.log("Value: "  +  str);
console.log("Type: " + typeof str);

console.log("Value: "  + newStr);
console.log("Type: " + typeof newStr);

// Question no: 10
// Answer no : 10

var userInput = prompt("enter any one ");
var upperCaseInput = userInput.toUpperCase();

console.log(upperCaseInput);



// Question no: 11
// Answer no : 11

var userWord = prompt("enter any words");

var chaar = userWord.charAt(0).toUpperCase();
var slicee = userWord.slice(1).toLowerCase();

var titleCase = chaar + slicee;

console.log("User input " + userWord);
console.log("Title input " + titleCase);

// Question no: 12
// Answer no : 12

var namber = 35.36;
var changes = namber.toString();

var result = changes.replace(".", "");

console.log("Number: " + namber);
console.log("Result: " + result);

// Question no: 13
// Answer no : 13

var university = "University of Karachi";
var charsArray = university.split("");

for (var i = 0; i < charsArray.length; i++) {
  console.log(charsArray[i] + "<br>");
  ;
}

// Question no: 14
// Answer no : 14


var userInput = prompt("Enter any text:");
var lastChar = userInput.charAt(userInput.length - 1);

console.log("User input: " + userInput + "<br>");
;
console.log("Last character of input: " + lastChar);
;