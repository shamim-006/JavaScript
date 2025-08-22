// //1st Student
// var a=5,b=10;
// var sum1=a+b;
// console.log(sum1);

// //2nd Student
// var a=15,b=15;
// var sum2=a+b;
// console.log(sum2);

// //3rd Student
// var a=55,b=15;
// var sum3=a+b;
// console.log(sum3);

//Function is a block of reuseable code
/*function sum(a,b){
    return a+b;
}
console.log(sum(5,5));
console.log(sum(15,50));
console.log(sum(25,750));*/


/*function greet(){
    console.log("Welocme to JavaScript Learning");
    
}
greet();*/


/*function sum(){
    var a=5,
    b=10;
    console.log(a+b);
    
}
sum();*/


/*function greet(name){
console.log("Hello " + name + " Welcome to Javascript world");

}
greet("shah");
greet("Mahmud");*/


/*var result=function sum(a,b){
console.log(a+b);

};
result(12,8);*/


///Anonymous Function
/*var result=function(a,b){
    console.log(a+b);
    
}
result(10,25);*/


/*function sum(a,b){
    return a+b;
}
var result = sum(28,5);
console.log(result);*/


///IIFE-immediately invoked function expression

/*(function(a,b){
    console.log(a+b);
    
})(5,10);*/

/*var result=(function(a,b){
    console.log(a+b);
    return a+b;
    
})(5,10);

console.log(result);*/



/*function calculator(num1,num2,operator){
let result;
switch(operator){
case "+":
    return num1+num2;
    
case "-":
    result=num1-num2;
    return result;
case "*":
    result=num1*num2;
    return result;
case "/":
    if(num2===0){
        return "0 is not allowed";
    }
    else{
result=num1/num2;
    return result;
    }
    
default:
    return 'no operator found';
}
    
}
console.log(calculator(5,2,"+"));
console.log(calculator(8,4,'-'));
console.log(calculator(10,0,'/'));*/





/*const calculator=(a,b,c)=>{
    if(c==='+')return a+b;
    else if(c==='-')return a-b;
    else if(c=='*') return a*b;
    else return a/b;
}
console.log(calculator(5,2,'+'));
console.log(calculator(8,4,'-'));
console.log(calculator(10,2,'/'));
console.log(calculator(3,10,'*'));*/


/*const calculator = (num1,num2,operator) => {
let result;
switch(operator){
case "+":
    return num1+num2;
    
case "-":
    result=num1-num2;
    return result;
case "*":
    result=num1*num2;
    return result;
case "/":
    if(num2===0){
        return "0 is not allowed";
    }
    else{
result=num1/num2;
    return result;
    }
    
default:
    return 'no operator found';
}
    
}
console.log(calculator(5,2,"+"));
console.log(calculator(8,4,'-'));
console.log(calculator(10,0,'/'));*/





// str="Shah";
// console.log(str[2]);





/*const isReverse = (str) => {
    let reverse="";
    for(let char=str.length-1; char>=0;char--){
        reverse = reverse + str[char];
        
    }
    return reverse;
}
console.log(isReverse("Shah"));*/






const isPaildrome = (str) => {
    let reverse="";
    for(let char=str.length-1; char>=0;char--){
        reverse = reverse + str[char];
        
    }
    // if(str===reverse){
    //     return true;
    // }else{
    //     return false;
    // }

    return str===reverse ? true : false; 
}
console.log(isPaildrome("level"));
