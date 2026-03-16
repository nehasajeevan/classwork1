//1.push------add at last

let f = ["apple","banana"];
f.push("cherry");
console.log(f);

//2.unshift----------add at first

let num = [3,4];
num.unshift(1,2);
console.log(num);

//3.pop--------remove the last value

let x = ["a","b","c","d"];
x.pop()
console.log(x);

//4.shift-----------remove the first value

let y = [10,20,30,40];
y.shift()
console.log(y);

//5.slice()    |    splice()

let z = ["apple","orange","kiwi","banana","cherry"];
let z1 = z.slice(1,4)
console.log(z1);


//===============================================
let a = ["a","b","c","d","e","f"];
a.splice(1,2)
console.log(a);


let color = ["red","blue"];
color.splice(1,0,"green","yellow")
console.log(color);

//6.concat---------get in one braces

let m = [1,2,3,4];
let n = [5,6,7,8];
let m1 = m.concat(n);
console.log(m1);

//7.at----------only write we say

let s = ["banana","orange","apple","mango"];
let s1 = s.at(1);
console.log(s1);

//8.length

let t = [1,2,3];
let size = t.length;
console.log(size);

//array map-------ellathilum baadhikum

let p = [1,2,3,4,5];
let p1 = p.map(n=>n*2)
console.log(p1);

//filter----------namak vnda mathram edka

let bnum = [10,20,30,40,50,60];
let bignum = bnum.filter(c=>c>35)
console.log(bignum);


let oddnum = [1,2,3,4,5,6,7,8,9,10];
let evennum = oddnum.filter(d=>d%2==0)
console.log(evennum);


let people = [{name:"neha",age:25},{name:"anu",age:22},{name:"malu",age:26},{name:"hridya",age:35}];
let evenage = people.filter(p=>p.age%2==0)
console.log(evenage);


//reduce----------oru answer aaki kittum

let numbers = [1,2,3,4,5,6,7,8,9,10];
let total = numbers.reduce((sum,m)=>sum + m,0)
console.log(total);


//find--------print only one value that matches on the given condition

let value = [10,20,30,40,50];
let found = value.find(v=>v>30)
console.log(found);


//includes-----------to check there is the value ,true or false

let values = [10,20,30,40,50,60];
console.log(values.includes(70));