//Question No 1
// Random email generator
prompt = require('prompt-sync')();
function RandomEmail() {
    let Name= prompt("Please Enter Name for Random Email: ");
    let lower=Name.toLowerCase().replaceAll(' ','.');
   
    let number="1234567890"
    let length=2;
    let num="";
   
    for (let i = 0; i <length; i++) {
        const value=Math.floor(Math.random()*number.length)
        num+=number.charAt(value)
    }
     let result=lower+num;
    return result;
}
const domain="@testing.com"
const Random=RandomEmail();
const FullEmail=Random+ domain;
console.log("your Email Address is : ", FullEmail);

//Question No 2

function RandomPassword() {
    let values="QAZwsxedcrfvtgbyhnujmikOLolp1234567890!@#$%^&()-+"
    let length=9;
    let R_Password=""
    for (let i = 0; i < length; i++) {
        const Random=Math.floor(Math.random()*values.length);
        R_Password+=values.charAt(Random);
        
    }
    return R_Password;
}

console.log("your Password is: ",RandomPassword());


//Question 3 
function SumofArray() {
    let val=0;
    let Array=[2,3,5,6,7,8];
    for (let i = 0; i < Array.length; i++) {
        const element = Array[i];
        val=element + val;
    }
    return val;
    
}
console.log(SumofArray());

//Question No 3

function LoginRoles() {
     let input= prompt("Please eneter Login Role: ");
     if (input=="admin"){
        console.log("full Access");
     } else if(input=="user"){
        console.log("Limited Access");
     }else if(input=="manager"){
        console.log("Modrate access");
     }else if (input=="guest") {
        console.log("View only");        
     }else{
        console.log("Role Not Found! You Don't have Access");
     }
}
LoginRoles();

//Question No 3 
//2nd Method Using Switch
function LoginRoles1() {
     let input= prompt("Please eneter Login Role: ");
     switch (input) {
        case "admin":
            console.log("full Access");
            break;
        case "user":
            console.log("Limited Access");
            break;
        case "manager":
            console.log("Modrate access");
            break;
        case "guest":
            console.log("View only"); 
            break;
        default:
            console.log("Role Not Found! You Don't have Access");
            break;
     }
    
}
LoginRoles1();


//Question 4
// Password Strength Checker
function PasswordStrength() {
    let password= prompt("Please Enter Passward:");
    if (password.length<6){
        console.log("Weak");
    }else if (password.length>=6 && password.length<=9) {
        console.log("Medium");
    }else{
        console.log("Strong");
    }
}
PasswordStrength();


//Question No 5 
//Count Even Numbers
function countEvennumber() {
    let array=[5,6,7,8,20,5,66,77,88]
    let count=0;
    for (let i = 0; i < array.length; i++) {
        let valuee=array[i];
        if (valuee%2==0) {
            count=count+1;
        }
    }
    console.log(count);
    return count;
   
    
}
countEvennumber();
