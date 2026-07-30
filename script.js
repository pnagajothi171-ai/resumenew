var price=500;
var cloth="dress";
var extraOffer=true;
console.log(price);
var a=10;
var a=20; //re-declaration of variable 'a' is allowed in JavaScript using 'var'
a=30; // re-assigning
console.log(a);

let age=20;
let voterId=false;
console.log(age>=18 && voterId==true); // true
console.log(age>=18 || voterId==false); // false
console.log(!voterId); // true
let ticket=true;
if(ticket==true){
    console.log("You can enter the movie theater");

} else{
    console.log("You cannot enter the movie theater");
}
let signal ="red"
if(signal=="green"){
    console.log("You can go");
}
else if(signal=="yellow"){
    console.log("You should wait");
}  else if(signal=="red"){
    console.log("You should stop");
}
else{
    console.log("Invalid signal");
}
let department ="EEE";
let array =[1,2,3,4,5]
console.log(array)
console.log(array[2])
console.log(array[array.length-1])
array.push(6)
console.log(array)
array.pop()
console.log(array)
array.shift()
console.log(array)  
let student={
    name:"John",
    age:20,
    department:"CSE",
    isGraduated:false
}   
console.log(student)
//method 1(DONT Notation)
console.log(student.name)
console.log(student.age)
//break notation
console.log(student["department" ])
let phone={
    brand:"Apple",
    model:"iPhone 13",
    price:1000,     
}
console.log(phone)
console.log(phone.brand)    
console.log(phone["model"])
