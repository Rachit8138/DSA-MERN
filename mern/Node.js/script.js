/* let n=5;

for (let i=0; i<n; i++){
    console.log("hello, ", i);//clg
}

//ls , touch script.js, node script.js
// you can run js file with the help of node 

console.log("bye"); */

/* ----------------- */
console.log(process.argv);

// you can pass arguments in console 

/* let args = process.argv;
for(let i =2;i<args.length; i++){// 2 space has been given for hte name of the array of file location 
    console.log("hello to ",args[i])
} */

// const someValue=require("./math");// in same directory accesing some fiels
// console.log(someValue);

// console.log(someValue.sum(2,2));
/* EXPORTING FROM DIRECTORY  */
// const info = require("./Fruits");
// console.log(info);



/* --------------------- */

import {s} from "./math.js"
console.log(s(1,2));

// in import you can choose which you want to import where requie gives you single entity 
// you cannot just write import and export and do the things 
// in the parent directory npm init 
// you will get package.json and add 
// "type"= module
/* import from directory  */
// import {generate} from "random-words"
// console.log(generate());