
let shar = "its mee";
let soso = "shops";

// copy 'Hello world' from hello into message


// now two variables hold the same data
/*alert(shar);
alert(soso);

//1
 let admin, name;
 name = "john";
 admin = name;
 alert(admin);
*/
//2
 let planet = "Earth";
 let currentvisitor = "vistor";


 //yes for birthday no for age because it changes 

 //let phrase = `can embed another ${str}`;
/*let mane ="mick";
alert(`hello", ${mane}`);
alert(`The result is ${1+2}`);
*/
let x = "5"; console.log(x + 2, x - 2);
console.log(0 == false, 0 === false)
console.log(null || "guest" )
console.log( "" && "hi")
console.log( typeof null)

let score = 65;
if (score < 0 || score > 100) {
  console.log("Invalid");
} else if (score >= 70) {
  console.log("A");
}
else if(score >= 60){
    console.log("B");
}
else if (score >= 50){
        console.log("C");
    }
else if(score >= 40){
    console.log("D");
}   
else if (score < 40){
    console.log("F");
} 


let n = 4;
if(n % 2 == 0){
    console.log("even");
}
else{
    console.log("odd");     
}

let a, b , c;
a = 10; b = 20; c = 30;     
if(a > b && a > c ){
    console.log("a is the largest");
}
else if(b > a && b>c){
    console.log("b is the largest");    
}
else if (c > a && c>b){
    console.log("c is the largest");    
}

let age =30;
if (age < 5){
    console.log("Free");
}
else if (age >= 5 && age <= 17){
    console.log("half price ");
}
else if( age >= 60){
    console.log("30% off");
}

let username = "admin";
let password = "1234";
if (username == "admin" && password == "1234"){
    console.log("Welcome admin");
}
else if (username == "admin" && password != "1234"){
    console.log("Wrong password");
}
else if (username != "admin" && password == "1234"){
    console.log("Wrong username");
}


let withdrawal = 1000;
let balance =500;
if (withdrawal > balance){
    console.log("Insufficient funds");
}
else if (withdrawal <= balance){
    let newbalance = balance - withdrawal;
    console.log("Withdrawal successful. New balance: " + newbalance);   
}



let num = 5;
if (num % 3 == 0 && num % 5 ==0){
    console.log("FizzBuzz");
}
else if ( num % 3 == 0){
    console.log("Fizz");
}
else if ( num % 5 ==0){
    console.log("Buzz");
}



let hasAppointment =true ? console.log("you can enter") : console.log("you cannot enter");
let hasID = true ? console.log("you can enter") : console.log("you cannot enter");  
let hostname = Null ? console.log(hostname) : console.log("");




let temp = 25;
if (temp <= 32){
    console.log("Hot");
}
else if(temp >= 25){
    console.log("Warm");
}
else if (temp >= 18){
    console.log("Cool");
}
else if (temp < 18){
    console.log("Cold");
}

/*// ===== 1. Grade calculator =====
let score = 42;
if (score < 0 || score > 100) {
  console.log("Invalid");
} else if (score >= 70) {
  console.log("A");
} else if (score >= 60) {
  console.log("B");
} else if (score >= 50) {
  console.log("C");
} else if (score >= 45) {      // D is 45–49
  console.log("D");
} else if (score >= 40) {      // E is 40–44 (this one was missing)
  console.log("E");
} else {                       // anything left over must be below 40
  console.log("F");
}
// Why it works: JavaScript checks from the top and stops at the FIRST true condition.
// If we reach "score >= 60", we already know it's NOT >= 70, so no need to say "&& score < 70".

// ===== 3. Largest of three =====
let a = 30, b = 30, c = 10;
if (a >= b && a >= c) {        // >= instead of >, so ties still work
  console.log("Largest: " + a);
} else if (b >= c) {           // if a isn't largest, it's between b and c
  console.log("Largest: " + b);
} else {
  console.log("Largest: " + c);
}

// ===== 4. Ticket price =====
let age = 30;
const fullPrice = 2000;
if (age < 5) {
  console.log("Price: ₦0");
} else if (age <= 17) {        // we already know age >= 5 here
  console.log("Price: ₦" + fullPrice / 2);
} else if (age >= 60) {
  console.log("Price: ₦" + fullPrice * 0.7);   // 30% off = pay 70%
} else {                       // everyone else (this was missing, so age 30 printed nothing)
  console.log("Price: ₦" + fullPrice);
}

// ===== 5. Login check =====
const savedUsername = "admin";
const savedPassword = "1234";
let username = "boss";
let password = "0000";
if (username === savedUsername && password === savedPassword) {
  console.log("Welcome");
} else if (username !== savedUsername && password !== savedPassword) {
  console.log("Wrong username and password");  // both wrong (was missing)
} else if (username !== savedUsername) {
  console.log("Wrong username");
} else {
  console.log("Wrong password");
}

// ===== 6. Withdrawal =====
let balance = 500;
let amount = 200;
if (amount <= 0) {             // check invalid input FIRST
  console.log("Invalid amount");
} else if (amount > balance) {
  console.log("Insufficient funds");
} else {
  const newBalance = balance - amount;
  console.log(`Withdrawal successful. New balance: ₦${newBalance}`);
}
// The backticks ` ` make a "template literal": ${...} puts a value inside the text.

// ===== 7. FizzBuzz =====
let num = 7;
if (num % 3 === 0 && num % 5 === 0) {   // check the "both" case FIRST
  console.log("FizzBuzz");
} else if (num % 3 === 0) {
  console.log("Fizz");
} else if (num % 5 === 0) {
  console.log("Buzz");
} else {
  console.log(num);            // was missing, so 7 printed nothing
}

// ===== 9. Visitor access =====
let hasAppointment = true;     // plain true/false values, nothing else
let hasID = false;
let hostName = null;           // lowercase null
if (hasAppointment && hasID) {
  console.log(`Access granted. Your host: ${hostName ?? "Reception"}`);
} else {
  console.log("Access denied");
}
// hostName ?? "Reception" means: use hostName, but if it's null/undefined, use "Reception".

// ===== 10. Temperature =====
let temp = 25;
if (temp >= 32) {              // was <= 32, which made 25 print "Hot"
  console.log("Hot");
} else if (temp >= 25) {
  console.log("Warm");
} else if (temp >= 18) {
  console.log("Cool");
} else {
  console.log("Cold");
}*/