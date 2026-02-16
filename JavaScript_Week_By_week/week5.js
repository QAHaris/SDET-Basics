//Question No 1
//Objects Destructuring
let user = {
  name: "Haris",
  role: "QA"
};

let { name, role } = user;
console.log(name);
//Question No 2
//Array Destructuring
let numbers = [10, 20, 30];

let [a, b] = numbers;
console.log(a,b); // 10

//Question No 3
let obj = {v: 5, 
    b: 10};
let {v} = obj;
console.log(v);
//Spead Operator Arrat Merging
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let mergedArray = [...arr1, ...arr2];
console.log(mergedArray);
let arr3 = [1,2,3];
let arr4 = [...arr3];
console.log(arr4);


//Question No 4
let j = [1,9];
let k = [...j, 3];
console.log(k);
