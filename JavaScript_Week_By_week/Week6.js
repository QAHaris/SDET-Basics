//promise

const { rejects } = require("node:assert/strict");
const { resolve } = require("node:dns");

//Question 1
let promise=new Promise((resolve,rejects)=>{
    resolve("Promise Resolved");
})
promise.then((result)=>{
    console.log(result);
})

//Question 2
Promise.resolve("Hello")
  .then(data => console.log(data));
//Async Await
async function test() {
  return "QAOps";
}

test().then(console.log);

async function example() {
  let result = await Promise.resolve(5);
  console.log(result);
}
example();

//Question No 3
async function test() {
  return 10;
}

test().then(console.log);


//Question No 4
let Information={
    Name:"Abdullah",
    Age:27,
    Role:"QA"
}
let fetch=Information.Name;
console.log(fetch);

//Question No 5
let Array=[2,10,15,8,3];
let [m,n]=Array;
console.log(m,n);