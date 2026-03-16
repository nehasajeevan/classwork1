//for each

let fruits = ["apple","banana","cherry","mango"];

function newfruit(name){
    console.log("fruits name:",name)
}
fruits.forEach(newfruit);

//============================================(anonymous)

let num = [10,20,30,40];

let newnum = function(nums){
    console.log("number -",nums)
}
num.forEach(newnum);

//make it simple
let num1 = [10,20,30];
num1.forEach(function(a){
    console.log("number:",a);
})

//===========================================(arrow)

let word = ["a","b","c","d","e"];

let wordfun = (w)=>{
    console.log("words:",w)
}
word.forEach(wordfun);

//simple method
let name = ["neha","anu","hridya"];
name.forEach((b)=>{
    console.log("names:",b);
})