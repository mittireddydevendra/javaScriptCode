Array.fromAsync(
    new Set([Promise.resolve(1), Promise.resolve(2), 
      Promise.resolve(3)]),).then((array)=>console.log(array)
);

// Using mapFn with a sync iterable

function delayedValue(v){
    return new Promise((resolve)=>setTimeout(()=>resolve(v),100))
}
Array.fromAsync(
    [delayedValue(1),delayedValue(2),delayedValue(3)],
).then((array)=>console.log(array));


function* makeIterableOfPromises() {
  for (let i = 0; i < 5; i++) {
    yield new Promise((resolve) => setTimeout(resolve, 100));
  }
}

(async () => {
  console.time("Array.fromAsync() time");
  await Array.fromAsync(makeIterableOfPromises());
  console.timeEnd("Array.fromAsync() time");
  // Array.fromAsync() time: 503.610ms

  console.time("Promise.all() time");
  await Promise.all(makeIterableOfPromises());
  console.timeEnd("Promise.all() time");
  // Promise.all() time: 101.728ms
})();

