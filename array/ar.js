const user1 ={
    name: "Devendra",
    address: {
        city: "Hyderabad"
    }
};

const user2 ={ ...user1}
user2.address.city ="vizag"
console.log(user1.address.city);

// Flatten a nested array 
// converting a multidimensional or 
// nested array into a single-level array.
const arr =[1,[1,2,3],[4,[5,6]]];
const result =arr.flat(Infinity);//all nesting levels
console.log(result);

const numbers = [10, 20, 30, 20, 40];
console.log(numbers.find(n => n === 20)); //20
console.log(numbers.filter(n => n === 20)); //20,20

const promise = new Promise((reject,reslove)=>{
    let success =true;

    if(success){
        reslove("Data fetched successfully")
    }else{
        reject("Something went wrong");
    }
});
promise 
.then(result =>console.log(result))
.catch(error =>console.log(error));

//async/await is cleaner way to handle Promises.

async function getUser(){
    try{
        const response = await fetch("url");
        const data = await response.json();
        console.log(data)
    }catch(error){
        console.log("Error:",error)
    }
}
getUsers();


/* Event bubbling: 
the target element towards its parent elements.

Event capturing: 
 the outer parent towards the target element.

document.querySelector("#parent")
    .addEventListener("click", () => {
        console.log("Parent clicked");
    });

document.querySelector("#child")
    .addEventListener("click", () => {
        console.log("Child clicked");
    });
    */

    function add(a,b){
        return a +b;
    }
    function sub(a,b){
        return a -b
    }
    function calc(a,b,callback){
        return callback(a,b);
    }
    console.log(calc(10,20,add))

// destructureing
//  to extract values from array and object
const d={
    name:"dev",
    age:25,
    city:{
        town:"HYD"
    }
}
const {name,city:{town}} = d;
console.log(town)