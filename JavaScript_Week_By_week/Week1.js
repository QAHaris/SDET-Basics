//Arrays,Objects,Functions,if Else
//Question 1
let c;
function Square(a) {
  c = a * a;
  return c;
}
Square(5);
console.log(c);

//Question 2

function CheckEvenOdd(e) {
  if (e % 2 == 0) {
    console.log("Even");
  } else {
    console.log("ODD");
  }
  return e;
}
CheckEvenOdd(6);

//Question 3
let Arr = [3, 8, 2, 10, 4, 12];
let largest = Arr[0];

function largestInArray() {
  for (let i = 0; i < Arr.length; i++) {
    if (Arr[i] > largest) {
      largest = Arr[i];
    }
  }

  return largest;
}
console.log(largestInArray());


//Question 4
let Details={
    name:"Haris",
    Age:27
}
console.log(`My Name is ${Details.name} and I am ${Details.Age} years old`);


//Question 5
 prompt = require('prompt-sync')(); //for user input
 userInput = prompt("Please Enter Array Element That You Want to count: ");
 let array=["apple", "banana", "apple", "orange", "apple"];
function countElement() {

  let count=0;
  for (let i = 0; i < array.length; i++) {
   if(userInput==array[i]){
    count=count+1;
  }
   
  }
 
  return count;
  
}
console.log(`${userInput} appears ${countElement()} times`);

