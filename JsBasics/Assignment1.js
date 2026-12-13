
//1 printed the giving variable and also the data types.
let num1 = 25;
console.log(num1  , typeof num1);
let str1 =  "JavaScript";
console.log(str1  , typeof str1);
let bool = true;
console.log("Are you learning JS : "+bool, typeof bool);
let age;
console.log(age  , typeof age);
num1 = null;
console.log(num1  , typeof num1);
let num2 = 123.45;
console.log(num2  , typeof num2);
num2 = 12345678901234567890n;
console.log(num2  , typeof num2);
let myName = Symbol("Aswin");
console.log(myName.description   , typeof myName);

//2 Printing only the variables
let Age = 36;  // number
console.log("MY Age is : "+Age);
let fName =  "Aswin";  //String
console.log("My name is : "+ fName);
let bool1 = true; // Boolean
console.log('I am physically Fit : '+bool1);
let obj = null; //Null
console.log(obj);
let sal = 3313131313131312312313131313n;// biginit
console.log(sal);
let myLearning = Symbol('PLAYWRIGHT'); // Symbol
console.log(myLearning.description);

//3. Predict the Output
//Without running the code, predict the output:
console.log(typeof 100); //Number
console.log(typeof "100"); //String
console.log(typeof true); //Boolean
console.log(typeof undefined); //undefined
console.log(typeof null);  // Null or Object
console.log(typeof 100n);  //Biginit

//4. Student Information
//Create variables to store:

const studentName = "Aswin";
let studentAge = 36 ;
let studentPercentage = '99%';
let course = "Whether the student has completed the course : "+true;
let studentGrade = "A Grade";


//5.Create two variables:
let userName;
let userEmail = null;
console.log(userName, typeof userName);
console.log(userEmail, typeof userEmail);

/*
1. What is the difference between undefined and null?
undefined means it got a variable but the value of the variable is not declared.
Null means the value for the variable migth be intetionally empty or blank  or left alone.

2. What does typeof userName return? undefined
3. What does typeof userEmail return? Object
4. Why is typeof null considered unusual in JavaScript?
As this is a Primitive data type, this might return with an intentional absenc of an Object value.

*/