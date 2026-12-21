/*    
call back(): 
   function is a passed as an argument to another function & executed
   inside that function.

*/

function add1(name, callback){
    console.log("Hi" + name)
    callback();
}
function message(){
    console.log("Welcome to javaScript!");
}
add1("dev",message);



function add(a,b){
 return a + b;
}
function sub(a,b){
    return a - b
}
function call(a,b,callback){
  return callback (a,b)
}
console.log(call(20,10,add))

// callback():

/*
 area squre: side*2
 area reactangle : side * side
 area triagle : 3/4 * s*s
*/


function square(side) {
    return side * side;
}

function triangle(side) {
    return Math.sqrt(3) / 4 * side * side;
}
function callbk(s, callback) {
    return callback(s);
}
console.log(callbk(11, triangle));
console.log(callbk(15, square));

function add11(a,b){
    return a + b;
}
function mult1(a,b){
    return a * b
}
function calback(a,b,callback){
    return callback(a,b)
}
console.log(calback(12,11,add11))