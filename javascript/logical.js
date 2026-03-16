//logical operators
console.log("&&")
console.log("||")
console.log("!")

let x = 10;
let y = 20;
let z = 10;

let m = 10;
let n = 30;

console.log(x==m && m==z);  //true
console.log(x==z && x==y); //false
console.log(x==n && y==m); //false

console.log(x==m || m==z); //true
console.log(x==m || z==n); //true
console.log(m==y || z==n); //false

console.log(!(x==m)); //false
console.log(!(n==y)); //true