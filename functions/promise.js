/*
A Promise in javaScript is an object that represents
the eventual completion or failure of an asyncronous
operation.
-Fetching API data.
-Reading files.
-Database operations.
-Login and registration requests.
*/

 const myPromise = new Promise ((reslove,reject)=>{
    let success =true;

    if(success){
        reslove("Data Success")
    }else{
        reject("Somethig went wrong")
    }
 });
 myPromise.then((result)=>{
    console.log(result)
 }).catch((error)=>{
    console.log(error);
 })