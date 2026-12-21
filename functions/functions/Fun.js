// function flatten(arr){
//     return arr.reduce((flat,item)=>
//         flat.concat(Array.isArray(item) ? flatten(item) : item), []);
// }

/*
Method	    Purpose	                                   Return
map()       Modify each element	                      New array
filter()	  Select elements based on condition	        New array
reduce()	  Accumulate values	                          Single value or accumulated result

*/

const array = [1, 2, 3, 4, 5];
const initialValue = 0;
const sumWithInitial = array.reduce(
  (acc, current) => acc + current,
  initialValue
);

console.log(sumWithInitial);

const arr =[1,2,3,4,5,6,7]
const mapped = arr.map((x)=>x*2);
console.log(mapped)

const ar =[1,2,3,4,5,6,7,8];
const result =ar.filter((cur)=>{
  return cur % 2 ===0;
});
console.log(result);

const a1 =['Apple', 'Banana', 'Avocado', 'Mango'];
const result1 =a1.filter((i)=>{
  return i.startsWith('A');
});
console.log(result1); 

const a2 =[10, 20, 30, 40];
const res= a2.filter((i)=>i<30)
console.log(res)

const a3 = [3, 5, 6, 8, 9, 12];
const resp = a3.filter((i)=>i % 3==0)
console.log(resp)


console.log(Array.from("foo"))

// [ "f", "o", "o" ]

const set = new Set(["foo", "bar", "baz", "foo"]);
console.log(Array.from(set));
// [ "foo", "bar", "baz" ]