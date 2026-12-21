/*
JS provides three ways to declare varibles: var,let, and const, 
but they differ in scope, hosting behaviour, and re-assigniment rules.
*/

// var: function or global scope, can be re-declared and updated.
var x =10;
var x =20; //re-declaration alloweed
console.log("Var:", x)

// let: block scope, can be updated but not re-declared in same block
let y = 30;
// let y = 40; Error (can't re-declare in same block)
y = 40; // update allowed
console.log("let:", y);

// const: block scope, cannot be reassigned
const z = 50;
// z = 60; Error (can't reassign)
console.log("const:", z);

// console.log(x)
// let x =10; //ReferenceError (x in TDZ)

console.log(y1);
var y1 =10;