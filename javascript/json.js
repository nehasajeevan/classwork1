//json - javascript object notation("double only")

let j = '{"name":"neha","age":21}'
let obj = JSON.parse(j)
console.log(obj.name);
console.log(obj.age);
try{
    let j = 'hii'
    console.log(obj);
}
catch(error){
    console.log("error",error)
}

//object
let myobj = {name:"techolas",age:25};
console.log(myobj);

//stringify()
let user = {name:"neha",age:21};
let u = JSON.stringify(user);
console.log(u);
console.log(typeof(u));


let username = '{"name":"anu","age":21}';
let n = JSON.parse(username);
console.log(n);
console.log(typeof(n));