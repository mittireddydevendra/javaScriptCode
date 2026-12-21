function Emp(id, name) {
    this.id = id;
    this.name = name;
}

function PermanentEmp(id, name) {
    Emp.call(this, id, name);
}

let emp1 = new PermanentEmp(101, "John Martin");

console.log(emp1.name);
console.log(emp1.id);

//Call function

function person(id,name){
    this.id =id;
    this.name =name;
}
function Permentperson(id,name){
    person.call(this,id,name);
}
let p1 =new Permentperson(102,"Dev")
console.log(p1.id)
console.log(p1.name)