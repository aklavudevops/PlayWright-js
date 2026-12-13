/*
Vairable 
- it is name of the storage location where we can store the data 
- In JS we use 3 keywords to declare variable

1.) Var (older type which is not recommended)
2.) Let (mutable data)
3.) Const (immutable data)

Types
- Primitive Data Type  - stores certain value
- Non Primitive Data Type  - stores the memory or reference of the data where it stored

Primitie Data types
-Number
-String
-Undefined 
-boolean
-Null

Added after ES6
-BigInt(NA Automation)
-Symbol(NA Automation)

Non Primitive Data types
-object
-Array
-Class
*/

//Number
let a =100;
console.log(a , typeof a);
let sal = 23;
console.log(sal, typeof sal);
let tem = -3;
console.log("temparatue :"+tem, typeof tem);

//Dynamic Behaviour
a="Aswin";
console.log(a,typeof a);

//Boolean 
let bool=true;
console.log("All are Present :"+bool, typeof bool);

//String
/*
collection os characters is called String

Single Quote : 'Aswin'
Double Quote : "Aswin"
template string (Added in ES 6) : ``aswin  (back tick)
*/

let s1 = 'Aswini';
let s2 = "aswin";
const s3 = `this is aswin
how are you
what is your age`;

console.log(s1,typeof s1);
console.log(s2,typeof s2);
console.log(s3,typeof s3);

//Undefined

/* It is nothing but when the variable is not initialized then the vlue of the variable adn the data type will be undefined
*/

let age;
console.log(age, typeof age);

//Null

/* 
Null is nothing but not known data or intentionally specify the bull data
*/
let aged= null;
console.log(aged, typeof aged);

//Biginit
/*
we need to use n at the end of the number declaration
*/
let number1=12000031301031230312313;
console.log(number1, typeof number1);

let number2= 23132131231231231313123131313n;
console.log(number2,typeof number2);

console.log(Number.MAX_SAFE_INTEGER);


//Symbol Type

/*
Symbol type is nothing but to create unique identifiers
It is applicable for Object
*/

//Object Literal

let Obj = {};
console.log(Obj, typeof Obj);

let person = {
    id : '100',
    name: 'Aswin'

}
console.log(person, typeof person);

//read,create,update and delete of an Object

console.log(person.id);
console.log(person['id']);

//create
person.address = 'HYD';
console.log(person);

//update
person.address = 'GNT';
console.log(person);

//delete
delete person.address;
console.log(person);
/*
//Big init Calculations
let n1=100n;
console.log(typeof n1);
let n2= 100n;
console.log(typeof n2);
let res = n1 + n2;
console.log(typeof res);
let n3 = 100;
let res1 = n1 + Biginit(n3);
console.log(res1); */

// Symbol
let profile = Symbol("QA");
console.log(profile);
console.log(typeof profile);

let employee = {
empName : "Aswin",
empId : 23
}
console.log(employee);
console.log(typeof employee);

employee.pId = 201;
console.log(employee);

// Symbol type will create unique properties for same Object
let propertyId = Symbol("pId");
let propertName = Symbol("pId");
//Syntax to aasign symbol type value as property [] -- objectNAme[variableNAme]
employee[propertyId] = 22;
employee[propertName] =32;

let student1 ={
    sName : 'aswin',
    sCourse : 'Playwright'
}
let student2 ={
     sName : 'seshu',
    sCourse : 'Playwright'
}

console.log(student1,student2);
let sID = Symbol("sNo");

student1[sID] = 11;
student2[sID] = 22;
console.log(student1,student2);//aswin git hub to check push changes
