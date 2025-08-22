// let arr=[];
// console.log(typeof arr);


// let arr={};
// console.log(typeof arr);


///Creating Array

///? Using Array Constructor
/*let fruits = new Array("apple","orange","banana");
console.log(fruits);*/


///?Using array literal
/*let fruits = ["apple","orange","banana"];
console.log(fruits);*/


///?How to create empty array
/*let arr=[];
console.log(typeof arr);*/

//*======
//*Acessing element
//*========
// let fruits=["apple","orange","banana"];
// //let fruits=["apple","orange","banana",1];
// console.log(fruits[0]);
// console.log(fruits[1]);
// console.log(fruits[3]);


///*======
//*Modifying element
//*====
/*let fruits=["apple","orange","banana"];
fruits[2]="mango";
console.log(fruits);*/


//*===
//*Array Traversal / Iterating over Arrays
//*===
//let fruits=["apple","orange","mango","grapes","banana"];

//? 1:for of loop //give values
/*for(let item of fruits){

    console.log(item);
    
}*/

///? by normal loop
/*for(let item=0;item<fruits.length;item++){
    console.log(fruits[item]);
    
}*/


///? 2:for in loop //it gives index value
/*for(let item in fruits){
    console.log(item);
    
}*/


//? 3:forEach method
/*fruits.forEach((curElem,index,arr)=>{
// console.log(`${curElem} ${index}`);
console.log(arr);

});*/



//? 4:map function
/*fruits.map((curElem,index,arr) => {
    //console.log(`${curElem} ${index}`);
    console.log(arr);
});*/


/*const myForEachArr = fruits.map((curElem,index,arr) => {
    //return `${curElem} ${index}`; 
    return `My fav fruit is ${curElem}`; 
});
console.log(myForEachArr);*/


//const numbers=[1,2,3,4,5];
/*numbers.forEach((curElem) =>{
  console.log(curElem*2);
  ///*Perform an action on each element 
});*/


/*const doubleValue = numbers.map((curElem) =>{
 //console.log(curElem*2);
 return curElem*2;
 ///*Creates a new array with transformed elements
});
console.log(doubleValue);*/



///*========
///* How to Insert,Add,Replace and delete element in Array
///*=====================

//?👉How to Insert,Add,Replace and delete element in Array(CRUD)
//let fruits=["apple","orange","mango","grapes","banana"];

//? 1: push(): Method that adds one or more elements to the end of an array.
//console.log(fruits.push("guava"));
//fruits.push("guava");

//console.log(fruits);

//? 2: pop(): Method that removes the last element from an array.

// console.log(fruits.pop());
// console.log(fruits);

//? 3: unshift(): Method that adds one or more elements to the beginning of an array.
//  console.log(fruits.unshift("guava"));
//  console.log(fruits);

//? 4: shift(): Method that removes the first element from an array.

// console.log(fruits.shift("guava"));
//  console.log(fruits);



//*What if,we want to add or  remove anywhere in an element
//*==============

/* Syntax*/
//? splice(start,deleteCount,item1,item2 ... )
let fruits = ["apple", "orange", "banana", "mango"];


//!what if want to add the element at the end
//fruits.splice(1,1,"grapes");
//fruits.splice(1,2,"grapes","jack-fruits");
//console.log(fruits);
//fruits.splice(-1,0,"grapes");
// fruits.splice(fruits.length,0,"grapes");
// console.log(fruits);



//**Searching in Array */

//? For search we have - indexOf,lastIndexOf, & includes
// const numbers=[1,2,3,6,4,5,6,7,8,9];

//? indexOf it returns the index number of the element
//?? Syntax:indexOf(searchElement,fromIndex)
//console.log(numbers.indexOf(4,5));
// const result=numbers.indexOf(6);
// console.log(result);
// const result1=numbers.lastIndexOf(6);
// console.log(result1);

//const result=numbers.lastIndexOf(6,8);
// const result=numbers.lastIndexOf(6,5);
// console.log(result);
// const result=numbers.indexOf(6,5);
// console.log(result);





//?Includes method checks if the an array includes a certain element
//?? Syntax:Includes(searchElement,fromIndex)
// const numbers=[1,2,3,6,4,5,6,7,8,9];
// //const result=numbers.includes(6);
// const result=numbers.includes(16);
// console.log(result);


// const months = ["jan", "march", "April", "June", "Jully"];

//?? 1:Add Dex at the end of the array
// months.splice(months.length,0,"Dec");
// console.log(months);

//?? 2:What is the return value of splice method
// months.splice(months.length, 0, "Dec");
//** When used to add element,the splice method returns an empty array[] */


//?? 3:Update the march to March(update)


// const indexToUpdate = months.indexOf("march");
// months.splice(indexToUpdate, 1, "March");
// //console.log(months);

// const u = months.indexOf("jan");
// months.splice(u, 1, "Jan");
// //console.log(months);



//?? 4:Delete June from an array
// const indexToDelete = months.indexOf("June");
// months.splice(indexToDelete, 1);
// console.log(months);



//*================================

//* Filter in Array
//*=================================

//? Search + Filter
//const numbers=[1,2,3,4,5,4,6,7,8,6,9];

//? 1: find Method:it finds the first element of the array
// const result= numbers.find((curElem) => {
//   return curElem>6;
// });
// console.log(result);



//? 2:findIndex

// const result=numbers.map((curElem)=> curElem*5 );
// console.log(result);

// const result2= result.findIndex((curElem) => {
//   return curElem>10;
// });
// console.log(result2);



//** Filter method*/
// const numbers=[1,2,3,4,5,6,7,8,9];

// const result = numbers.filter((curElem)=>{
//   return curElem>5;
// });
// console.log(result);




//?UseCase:In E-commerce website when we want to Remove or delete any product from addToCart page
//!Ex. let's say user wants to delete value 6
// let value =6;
// const numbers=[1,2,3,4,6,5,6,7,8,9];

// let  updatedCart=numbers.filter((curElem)=>{
// return curElem!==value;
// });
// console.log(updatedCart);






//? Example:Filtering Product
