let styles = ["jazz", "Blues"];
styles.push("Rock-n-Roll");
styles[1] = "Classics";
styles.shift();
styles.unshift("Rap ", "Reggae ")


//Write the function camelize(str) that changes dash-separated words like “my-short-string” into camel-cased “myShortString”.
function camelize(str){
    str.split("-")
    .map((word, index)=> index == 0 ? word : word[0].toUpperCase() + word.slice(1))
    .join("");

}

//Write a function filterRange(arr, a, b) that gets an array arr, looks for elements with values higher or equal to a and lower or equal to b and return a result as an array.
function filter(arr, a, b){
   return arr.filter(item => (item >=a && item <= b));
}
let arr = [5,7,9,1,4,2];
console.log(filter(arr,1,4));


//Write a function filterRangeInPlace(arr, a, b) that gets an array arr and removes from it all values except those that are between a and b. The test is: a ≤ arr[i] ≤ b.
function inplace(arry, a,b){
    for(let i =0; i< arry.length; i++){
        if (arry[i] < a ||  arry[i] > b){
           arry.splice(i, 1);
           i--;
        }
    }
}
let arry = [5, 3, 8, 1];
console.log(inplace(arr, 1, 4));


// sort in decreasing order
let arrk = [5, 2, 1, -10, 8];
arrk.sort((a,b) =>(b-a));
console.log(arrk);


//Copy and sort array
function copySorted(arra){
    return arra.slice().sort();
}
let arra = ["HTML", "JavaScript", "CSS"];
let sorted = copySorted(arra);
console.log(sorted);
console.log(arra);

//Create an extendable calculator


//You have an array of user objects, each one has user.name. Write the code that converts it into an array of names.
function getnames(users){
   return  users.map(user => user.name);
}
let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 28 };

let users = [ john, pete, mary ];

let names = getnames(users);

console.log( names );


//Map to objects/Write the code to create another array from it, of objects with id and fullName, where fullName is generated from name and surname.
function getFullName(users){
    return users.map( user =>({
        fullname: user.name +" " + user.surname,
        id : user.id
    }))
}
let mark = { name: "Mark", surname: "Otto", id: 1 };
let jacob = { name: "Jacob", surname: "Thornton", id: 2 };
let larry = { name: "Larry", surname: "Bird", id: 3 };
let user1 =[mark, jacob, larry];
let usersMapped = getFullName(user1);
console.log(usersMapped);


//Write the function sortByAge(users) that gets an array of objects with the age property and sorts them by age.
function sortByAge(users){
    return users.sort((a,b) => a.age - b.age);
}
let user2 = [ { name: "John", age: 25 }, { name: "Pete", age: 30 }, { name: "Mary", age: 28 } ];
sortByAge(user2);
console.log(user2);


//Write the function shuffle(array) that shuffles (randomly reorders) elements of the array.
function shuffle(array) {
  array.sort(() => Math.random() - 0.5);
}
let arro = [1, 2, 3];
shuffle(arro);
console.log(arro);


//Write the function getAverageAge(users) that gets an array of objects with property age and returns the average age.
function getAverageAge(users){
      return users.reduce((sum, user) => sum + user.age, 0) / users.length;
}
let john4 = { name: "John", age: 25 };
let pete4 = { name: "Pete", age: 30 };
let mary4 = { name: "Mary", age: 29 };

let arr4 = [ john, pete, mary ];
console.log( getAverageAge(arr4) );



//Create a function unique(arr) that should return an array with unique items of arr.
function unique(arr) {
  let result = [];

  for (let str of arr) {
    if (!result.includes(str)) {
      result.push(str);
    }
  }
  return result;
}

let strings = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];
console.log( unique(strings) );



//Create a function groupById(arr) that creates an object from it, with id as the key, and array items as values.
function groupById(array) {
  return array.reduce((obj, value) => {
    obj[value.id] = value;
    return obj;
  }, {})
}



//the 15 visitor exercises
const visitors = [
  { name: "Tolu",  host: "Mr. Bello", department: "HR",      checkedIn: true,  minutes: 45 },
  { name: "Ada",   host: "Mrs. Eze",  department: "Finance", checkedIn: false, minutes: 30 },
  { name: "Chidi", host: "Mr. Bello", department: "HR",      checkedIn: true,  minutes: 90 },
  { name: "Ngozi", host: "Mr. Okafor", department: "IT",     checkedIn: true,  minutes: 15 },
  { name: "Musa",  host: "Mrs. Eze",  department: "Finance", checkedIn: false, minutes: 60 },
  { name: "Bisi",  host: "Mr. Okafor", department: "IT",     checkedIn: true,  minutes: 120 },
];

for(let i = 0; i< visitors.length; i++){
    console.log(visitors[i].name)
}

visitors.forEach((visitor)=>{
    console.log(visitor.name)
})

visitors.map(visitor =>{
return (visitor.name)
})

visitors.filter(visitor => {
//return visitor.checkedIn ? true : false
 return visitor.checkedIn
})

visitors.filter(visitor =>   visitor.host === "Mr. Bello");

visitors.find(visitor => visitor.name ==="Ngozi");

visitors.some(visitor => visitor.department === "Finance" && visitor.checkedIn );

visitors.reduce((sum, visitor)=> sum + visitor.minutes, 0 );

visitors.filter(visitor => visitor.department === "IT"  && visitor.checkedIn)
.map(visitor => visitor.name)

visitors.reduce((sum, visitor)=> sum + visitor.minutes, 0)/ visitors.length

let copiedVisitors = [...visitors]
copiedVisitors.sort((a,b)=> b.minutes-a.minutes);

// had some issues here used ai to learn it 
let hostCounts = visitors.reduce((sum, visitor) => {
    sum[visitor.host] = (sum[visitor.host] || 0) + 1;

    return sum;
}, {});

console.log(hostCounts);


function visitorsByDepartment(dept){
    return visitors.filter(visitor => visitor.department === dept)
    .map(visitor => visitor.name)
}
visitorsByDepartment("Finance")


visitors.map(visitor => {
    return visitor.name + " (" + visitor.department + ") " + "-"+ visitor.minutes + " mins"
    //  return `${visitor.name} (${visitor.department}) - ${visitor.minutes} mins`;
})

// idk number 15 , dont understand when ai explains either