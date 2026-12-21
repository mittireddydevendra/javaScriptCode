const employee = [
    {id:1,name:"Dev",salary:25000},
    {id:2,name:"Rishi",salary:30000}
];
//create-push
employee.push({
    id:3,
    name:"Ajay",
    salary:35000
});
console.log("create: ",employee)

//Read-Display all employees

console.log("Read: ",employee)

//Update-find
let emp= employee.find(employees=>employees.id===2);
if(emp){
    emp.salary =45000;
}
console.log("Update: ",employee)

// 4. DELETE - Remove employee with id 1
let employees = employee.filter(emp => emp.id !== 1);

console.log("Delete:", employees);

//CURD

const employe =[
    {id:1,name:"dev",sal:35000},
    {id:2,name:"rishi",sal:45000},
]

//create- push
employe.push({id:3,name:"dev",sal:55000})
console.log("create: ", employe)

//Read
console.log("Read:",employe)

//Update - find

let emp1 = employe.find(em=>em.id===2)
if(emp1){
    emp1.sal=65000
}
console.log("Update:",employe)

//delete-filter
let emp2 = employe.filter(emp=>emp.id!==3)
console.log("Delete: ",emp2)