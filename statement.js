/*var temperature=25;

if(temperature>30){
    console.log("let's go to beach");
    
}else{
    console.log("let's watch tv");
    
}*/


/*var temperature=25;

if(temperature>=30){
    console.log("let's go to beach");
    
}else if(temperature>=20 && temperature<30){
    console.log("let's watch tv");
    
}else{
    console.log("Then sleep more");
    
}*/



/*let userAge=25;
let isCitizen=true;
let isRegistered=true;
if(userAge>=18 && isCitizen && isRegistered){
    console.log("You are eligible to do vote");
    
}else if(userAge>=18 && isCitizen && !isRegistered){
  console.log("You are not registered");
    
}else if(userAge>=18 && !isCitizen){
    console.log("You are not citizen");  
}else{
    console.log("You can't do vote");
    
}*/


/*let userAge = 19;
let isCitizen = true;
let isRegistered = true;

if (userAge >= 18) {
    if (isCitizen) {
        if (isRegistered) {
            console.log("You are eligible to vote");
        }
        else {
            console.log("You are not eligible due to registration status");

        }
    } else {
        console.log("You are not eligible due to citizenship status");

    }
} else {
    console.log("You are not eligible to vote (Younger) ");

}*/

/*var num=6;
if(num%2===0){
    console.log(num + " is an even number");
    
}else{
    console.log(num+" is not an even number");
    
}*/


/*var num=13;
var isPrime=true;
for(var i=2;i<num;i++)
{
    if(num%i===0){
        isPrime=false;
        break;
    }
}
if(isPrime){
    console.log("Num is prime");
    
}else{
    console.log("Num is not prime");
    
}*/



/*var num=-5;
if(num>0){
    console.log(num + " is a positive number");
    
}else if(num<0){
    console.log(num + " is a negative number");
    
}else{
    console.log(num + " is a zero");
    
}*/



///Switch Statement
/*var day="Monday";
switch(day){
    case "Monday":
        console.log("today is monday");
        break;
    case "Friday":
        console.log("today is off day");
        break;
    
    case "Thursday":
        console.log("Let's go outside");
        break;
    
    default:
        console.log("no condition match");
        
}*/


/*var areOfShapes="square";
var a=5;
var b=10;
var result;
switch(areOfShapes){
    case "square": 
        result=a*a;
        console.log(result);
        break;
    case "circle":
        var r=2;
        result=3.1416*(r*r);
        console.log(result);
        break;
    case "rectangle":
        result=a*b;
        console.log(result);
        break;
    default:
        console.log("sorry the shape is not available");
        
        
}*/


var year=2021;
if((year%4===0) && (year%100!==0) || (year%400===0)){
    console.log(year," is a leap year ");
    
}else{
    console.log(year," is not leap year");
    
}



