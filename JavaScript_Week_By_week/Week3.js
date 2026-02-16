let a = 10;
a = 20;
console.log(a);


///Data Tyoes
let x = "hello";
console.log(typeof x);

//fumnctions

function Greet() {
   return console.log("Hello world! Aoa");
    
}
Greet();
function multiple(a,b) {
     return console.log( a*b);
    
    
}
multiple(5,6);


const add= (a,b)=>{
    return console.log(a+b);

}
add(5,6);


//arrays
let fruits = ["apple", "banana", "mango"];
console.log(fruits.push("Haris"));
console.log(fruits);

console.log(fruits.pop());
console.log(fruits);

let numbers = [1,2,3,4];

let doubled = numbers.map(n => n * 3);
console.log(doubled);
console.log(doubled.length);



//Objects
let Employee={
    Name:"Haris",
    Age:27,
    Department:"QA"
}
Employee.Salary=50000;
console.log(Employee);
console.log(Employee.Department);