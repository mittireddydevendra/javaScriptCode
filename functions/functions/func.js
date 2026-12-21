function resolve(x){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(x);
        },2000)
    })
}

// async function expression assigned to a variable

// const add = async function (x){
//     const a = await resolve(20);
//     const b = await resolve(30);
//     return x + a + b;
// };
// add(10).then((v)=>{
//     console.log(v);
// })

// async function expression used as an IIFE

(async function (x) {
    const p1 = Promise.resolve(20);
    const p2 = Promise.resolve(30);

    return x + (await p1) + (await p2);
})(10).then((v) => {
    console.log(v); // 60
});
