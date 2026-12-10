/*function min(a,b){
    if (a>b){
        return a;
    }
    else{
        return b;
    }
}*/

function min(a,b){
    return (a<b) ? a : b;
}
console.log(min(2,5))
console.log(min(3, -1))
console.log(min(1,1))


function pow(x,n){
    let result = x;
    for(let i = 1; i<= n; i++){
    result *= x ;
return (result);
    } 
}
console.log(pow(3, 2))
console.log(pow(3, 3)) 
console.log(pow(1, 100)) 

// function checkage(age){
//     return (age > 18) ? true : console.log('Did parents allow you?');
// }
// checkage(7)

/*function checkage(age){
    return (age> 18) || console.log('Did parents allow you?');
}
*/

function sum(a,b){
    return a+b ;
}
//function expression
// let sum = function(a,b){
//     return a+b;
// }

console.log(sum(1,2))
console.log(sum(2,3))
console.log(sum(3,4))



function max(a,b){
    if(a>b){
        return a;
    }
    else{
        return b;
    }
}
// arrow function
// let max = (a,b) => (a>b) ? a : b; 
console.log(max(1,2))
console.log(max(2,1))
console.log(max(1,1))



function palindrome(str){
    let reversed = str.split("").reverse("").join("");
    return (reversed === str ? true : false);
}
console.log(palindrome("madam"));
console.log(palindrome("mine"));
console.log(palindrome("racecar"));


function captilise(cap){
  let first = cap.charAt(0).toUpperCase();
  let rest = cap.slice(1).toLowerCase();
    return first + rest;
}
console.log(captilise("hello"));
console.log(captilise("wORLD"));
console.log(captilise("javaScript"));



function vowel(vow){
    let count = 0;
    const char = vow.toLowerCase()
    for(i= 0; i<vow.length; i++){
       // let char = vow.toLowerCase().includes("a" || "e" || "i"||"o" || "u");
        if("aeiou".includes(char[i])){
            count++;
        }
    }
    return count;
}

console.log(vowel("hello"));
console.log(vowel("world"));
console.log(vowel("javascript"));


function Fahrenheit(temp) {
    let f = (temp * 9/5) +32
    return f;
}
// arrow functions
// let Fahrenheit = (temp) => (temp * 9/5) +32;
console.log(Fahrenheit(9));
console.log(Fahrenheit(20));
console.log(Fahrenheit(37));
