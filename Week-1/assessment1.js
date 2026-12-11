const a = [3, 1, 2];
const b = a.map(n => n * 2);
a.push(4);
console.log(a, b, a.length);
//it prints [3,1,2,4], [6,2,4], 4


function check(n) {
  if (n > 10) return "big";
  if (n > 5) return "medium";
  return "small";
}
console.log(check(10), check(11), check(5));
//returns "medium" , "big" , "small"


function total(prices) {
  let sum = 0;
  for (let i = 0; i <= prices.length; i++) {
    sum += prices[i];
  }
}
console.log(total([100, 200, 300]));
// doesnt return sum which results to "undefined" and also, incorrect loop condition it should be i < prices.length not i <= prices.length


function isAdult(age) { return age >= 18; }
function square(n) { return n * n; }
// age => age >=18    n => n*n


//Write evensDoubled(nums) using filter and map: [1, 2, 3, 4] → [4, 8]. Then answer in a comment: does it change the original array? Why or why not?
function evensDoubled(nums) {
    return nums.filter(num => num % 2 ==0)
    .map(num => num * 2)
}
let nums =[1,2,3,4,5,6,7,8]
console.log(evensDoubled(nums));
// it doesnt change the orginal array because they leave the orginal array and give a brand new array 



const orders = [
  { item: "Rice",  price: 45000, paid: true },
  { item: "Oil",   price: 12000, paid: false },
  { item: "Beans", price: 30000, paid: true },
  { item: "Sugar", price: 8000,  paid: false },
];

const names = orders.filter(order=> !order.paid)
.map(order=> order.item)
console.log(names);

const totals = orders.filter(order=> order.paid )
.reduce((sum, order)=> sum + order.price, 0)
console.log(totals);

const price = orders.some(order=> order.price >40000)
console.log(price);

const under = orders.find(order => order.price < 10000)
console.log (under)


function countWords(words){
    return words.reduce((sum , word)=>{
        sum[word]= (sum[word] || 0 ) + 1;
        return sum
    },{})
}
console.log(countWords(["yes", "no", "yes", "yes"]));

//8 a) map is used to transform an array, creating a new array without changinng the orginal array while for each is does not return a new array it just performs actions on each item
//b) push and sort
//c)a callback function is a function that is given to another function and waits to be called by that other function 
/*example 
function name(){
console.log("sharon");}
 function greeting (greet, func){
console.log(greet)
 func()}
 greeting("hello" + name)
*/






