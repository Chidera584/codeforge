// The logbook. Starts empty; check-ins add to it.
const visitors = [];
// 1. Add a visitor.
//    If someone with this name is ALREADY checked in, print "<name> is already checked in" and stop.
//    Otherwise push { name: name, host: host, checkedIn: true } and print "<name> checked in to see <host>".
function checkIn(name, host) {
  // hint: use find() to see if they're already in
 const checkIns = visitors.find(vistor =>vistor.name === name && vistor.checkedIn )
 if (checkIns){
     console.log( `${name} is already checked in`)
 }
 else{
    visitors.push( { name: name, host: host, checkedIn: true })
    console.log(`${name} checked in to see ${host}`) 
 }
}

// 2. Check a visitor out.
//    Find the visitor who is checked in with this name.
//    If found: set their checkedIn to false and print "<name> checked out".
//    If not found: print "<name> not found".
function checkOut(name) {
  // hint: find(), then change the property on the object you found
  const checkouts = visitors.find(vistor => vistor.name === name && vistor.checkedIn)
  if (checkouts){
    checkouts.checkedIn = false
    console.log( `${name} checked out`)
  }
  else{
     console.log( `${name} not found`)
  }
}

// 3. Return an array of the NAMES of everyone currently checked in.
function listCurrentlyIn() {
  // hint: filter + map
  return visitors.filter(vistor => vistor.checkedIn)
  .map(vistor => vistor.name)

}

// 4. Return an object counting visitors per host, e.g. { "Mr. Bello": 2, "Mrs. Eze": 1 }
function reportByHost() {
  // hint: same reduce pattern as Q7 today
  return visitors.reduce((count , visitor)=>  {
    count[visitor.host] = (count[visitor.host] || 0 )+ 1;
return count}, 
    {})
}

// ===== Tests: run with: node week-1/visitor-log.js =====
checkIn("Tolu", "Mr. Bello");
checkIn("Ada", "Mrs. Eze");
checkIn("Chidi", "Mr. Bello");

checkIn("Tolu", "Mr. Bello");      // should say already checked in
checkOut("Ada");
checkOut("Kemi");                  // should say not found
console.log(listCurrentlyIn());    // ["Tolu", "Chidi"]
console.log(reportByHost());       // { "Mr. Bello": 2, "Mrs. Eze": 1 }