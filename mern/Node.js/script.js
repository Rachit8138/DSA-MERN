/* let n=5;

for (let i=0; i<n; i++){
    console.log("hello, ", i);//clg
}

console.log("bye"); */
// console.log(process.argv);

// let args = process.argv;
// for(let i =2;i<args.length; i++){// 2 space has been given for hte name of the array of file location 
//     console.log("hello to ",args[i])
// }

const someValue=require("./math");// in same directory accesing some fiels
console.log(someValue);