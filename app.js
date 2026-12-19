/*// chapter no: 21 to 25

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

// chapter no:26 to 30

// Quesion no: 1
// Answer no: 1

var usernam = prompt("Enter a positive number:");

var round = Math.round(usernam);

var floor = Math.floor(usernam);

var ceil = Math.ceil(usernam);

console.log(usernam);
console.log(round);
console.log(floor);
console.log(ceil);

// Quesion no: 2
// Answer no: 2

var usernam = prompt("Enter a negative number:");

var round = Math.round(usernam);

var floor = Math.floor(usernam);

var ceil = Math.ceil(usernam);

console.log(usernam);
console.log(round);
console.log(floor);
console.log(ceil);

// / Quesion no: 3
// Answer no: 3

var usernum = Number(prompt("Ennter a number (-4 me ho ya sadha 5)"));
var abs = Math.abs(usernum);

console.log("The absolute value of " + usernum + " is " + abs);


// / Quesion no: 4
// Answer no: 4

var random = Math.floor(Math.random() *6) + 1;

console.log("random value:" + random);

// / Quesion no: 5
// Answer no: 5

var coin = Math.floor(Math.random() *2) + 1;

if (coin === 2) {
  console.log(coin + "<br>");
  
  console.log("random coin value: Head");
  ;
  
}else{
  console.log(coin + "<br>");
  
  console.log("random coin value: Tail");
  ;
}

// / Quesion no: 6
// Answer no: 6


var hundredNam = Math.floor(Math.random() * 100) + 1;

console.log("random number 1 to 100" + hundredNam + " ");

// / Quesion no: 7
// Answer no: 7

var waigthInput = prompt("Enter your weight in kilogram");

var weight = parseFloat(waigthInput);

console.log("The weight of user is " + weight + " kilograms");

// / Quesion no: 8
// Answer no: 8

var secretNum = Math.floor(Math.random() * 10) + 1;
console.log(secretNum);

var gusseNum = Number(prompt("Enter your number 1 to 10 "));

if(gusseNum === secretNum){
  alert("Congratulations!")
}else{
  alert("Try again!")
}

// chapter no:31 to 34

// / Quesion no: 1
// Answer no: 1

var currentTime = new Date();

console.log(currentTime);

// / Quesion no: 2
// Answer no: 2

var months = [  "January", "February", "March", "April",  "May", "June","July", "August", "September", "October", "November", "December"];

var currentMonth = new Date().getMonth();

console.log("currentMonth: " + months[currentMonth]);


// / Quesion no: 3
// Answer no: 3

var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

var today = new Date().getDay();

var dayName = days[today];

console.log(dayName.slice(0,3));


// / Quesion no: 4
// Answer no: 4

var today = new Date().getDay();

if(today === 0 || today === 6){
  console.log("It's Fun day");
  
}

// / Quesion no: 5
// Answer no: 5

var today = new Date().getDay();

if(today < 16){
  console.log("fisrt fifteen days");
  
}else{
  console.log("last fiften days");
  
}

// / Quesion no: 6
// Answer no: 6

var today = new Date();

var time = today.getHours();

if(time < 12){
  console.log("Its AM");
  
}else{
  console.log("Its PM");
  
}


// chapter no:35 to 38

//  Quesion no: 1
// Answer no: 1


function tellTime(){
  var newDate = new Date()
  console.log(newDate);
  
}

tellTime()

//  Quesion no: 2
// Answer no: 2

function name(){
  var fisrtNmae = prompt("enter your fisrtname")
  var lastName = prompt("enter your lastname")
  
  var fullName = fisrtNmae + lastName;

  alert("welcome" + " " + fullName)
  
}

name()

//  Quesion no: 3
// Answer no: 3

function number(){
  var fisrtNumber = prompt("enter your fisrtNumber")
  var lastNumber = prompt("enter your lastNumber")

  var fulNumber = fisrtNumber + lastNumber;

  console.log(fulNumber);
  
}

number()

//  Quesion no: 4
// Answer no: 4

function method(num1, num2, operator){

  if(operator === "+"){
    return num1 + num2;
  }
  else if(operator === "-"){
    return num1 - num2;
    }
  else if(operator === "*"){
    return num1 * num2;
  }
  else if(operator === "/"){
    return num1 / num2;
  }
  else{
    return "Invalid Operator";
  }

}

var num1 = Number(prompt("Enter first number"));
var num2 = Number(prompt("Enter second number"));
var operator = prompt("Enter operator");

var result = method(num1, num2, operator);

alert("Answer is: " + result)

//  Quesion no: 5
// Answer no: 5

function multiply(num){
  return num * num;
}

var number = Number(prompt("enter your number"));

var result = multiply(number);

alert(result)

//  Quesion no: 6
// Answer no: 6

function counting(start, end){

  for(var i = start; i <= end; i++){

    console.log(i + "<br>");    

  }
}

var start = Number(prompt("Enter start number"));
var end = Number(prompt("Enter end number"));

counting(start, end)

//  Quesion no: 7
// Answer no: 7

function calculateArea(width,heigth){
  var multiply = width * heigth;
  return multiply
}

var h = 5;
var w = 7;

console.log(calculateArea(h, w));*/


// chapter no : 38 to 42

//  Quesion no: 1
// Answer no: 1

// var a = Number(prompt("Enter your number"));
// var b = Number(prompt("power number"));

// function power(a,b) {
//   console.log(a ** b);
  
  
// }
// power(a,b)


// //  Quesion no: 2
// // Answer no: 2

// var years = Number(prompt("enter a year"));

// function cheakYears(years) {
//   if (years % 400 === 0) {
//     console.log("leap year");
    
//   }else if (years % 100 === 0) {
//     console.log("not leap year");
    
//   }else if (years % 4 === 0) {
//     console.log("leap yaer");
    
//   } else {
//     console.log("not leap year");
//   }
// }

// cheakYears(years)

//  Quesion no: 3
// Answer no: 3
//  function index(word,char) {
//   for(var i = 0; i < word.length; i++){
//     if (word[i] === char) {
//       return i;      
      
//     }
//   console.log(i);

//   }
//   return -1;
//  }

//  index("pakistan" , "i");

//  Quesion no: 4
// Answer no: 4

// function removeVowels(sen) {
//   var result = "";

//   for (let i = 0; i < sen.length; i++) {
    
//     if (
//       sen[i] !== "a" &&
//       sen[i] !== "e" &&
//       sen[i] !== "i" &&
//       sen[i] !== "o" &&
//       sen[i] !== "u"

//     ) {
//       result += sen[i];
//     }
    
//   }
  
//   return result;
// }

// var user = prompt("enter your sentence")
// console.log(removeVowels(user));

// //  Quesion no: 5
// // Answer no: 5

// var huors = Number(prompt("Enter your working time"));

// function timingCheack(huors) {

//   if (huors > 40) {

//     var overTime = huors - 40;
//     var payment = overTime * 12;

//     console.log("over time working ki payment rs:" + payment);    
    
//   }else{
//     console.log("no over time ");
    
//   }
  
// }

// timingCheack(huors)
