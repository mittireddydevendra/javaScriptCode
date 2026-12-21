/*
reduce(): all elements of an array and return a single value.

*/

const array = [1,2,3,4];
const initiaValue= 0;
const sumWithInitial =array.reduce((acc,curr)=>acc + curr,initiaValue,);
console.log(sumWithInitial);

const arr = [15, 16, 17, 18, 19];

function reducer(accumulator, currentValue, index) {
  const returns = accumulator + currentValue;
  console.log(
    `accumulator: ${accumulator}, currentValue: ${currentValue}, index: ${index}, returns: ${returns}`,
  );
  return returns;
}

arr.reduce(reducer);

const ar =[,9,8,7,6,5]

function reducer1(acc,cur,initial){
const returns =acc +cur;
console.log(`acc:${acc},cur:${cur}, initial:${initial}`);
return returns;
}
ar.reduce(reducer1);