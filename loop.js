/// While Loop

//1 to 10 

/*var num=1;
while(num<=10){
    console.log(num);
    num++;
    
}*/

/*var num=1;
do{
    console.log(num);
    num++;
    
}while(num<=10)*/


/*for(var num=1;num<=10;num++){
    console.log(num);
    
}*/


//Table of 5

/*var num=5;
var i=1;
while(i<=10){
    console.log(num + "*"+ i + " = " + num*i);
    i++;
    
}*/


/*var num=1;
while(num<=10){
    console.log("5 * " + num + " = " + 5*num);
    num++;
    
}*/



/*let userInput;
let positiveNumber;
do{
    userInput=prompt("Enter any positive number ");
    positiveNumber=parseFloat(userInput);
}while(isNaN(positiveNumber) || positiveNumber<0);
console.log("You entered a valid positive number = ",positiveNumber);*/


/*var sum = 0;
debugger;
for (var num = 1; num <= 10; num++) {
    sum = sum + num;
}
console.log(sum);*/

/*for(var num=1;num<=10;num++)
{
   console.log("5 * " + num + " = " + (5*num));
    
}*/



 for(var i=1;i<=5;i++){
    var pattern="";
    for(var j=1;j<=i;j++){
        pattern=pattern+" *";
    }
    console.log(pattern);
 }

