const array = [1,2,3,4];
const initialValue = 0;
const sumWithInitial =array.reduce(
    (acc,curr)=>acc +curr,initialValue,
);
console.log(sumWithInitial);

console.log(Array.isArray([1,2,3]))
setImmediate(() => console.log('setImmediate'));
process.nextTick(() => console.log('nextTick'));
Promise.resolve().then(() => console.log('promise'));
console.log('sync');

// sync
// nextTick
// promise
// setImmediate