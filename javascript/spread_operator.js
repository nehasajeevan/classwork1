//spread operator(...)

let arr1 = [1,2,3,4]
let arr2 = [...arr1,4,5]
console.log(arr2);

//====================
let numbers = [10,20,30]
let copynum = [...numbers,]
console.log(copynum);

//==================object
let person = {
    name : "techolas",
    age : 21
};
let newperson = {
    ...person,
    city : "kannur"
};
console.log(newperson);