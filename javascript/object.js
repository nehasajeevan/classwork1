//normal object
let myobj = {
    a:100,
    b:200,
    c:300
}
console.log(myobj);

//object function
let Myobj ={
    x:10,
    y:20,
    z:function(){
        console.log("hello object function");
    }
}
console.log(Myobj);
console.log(Myobj.z());

//
let Nameobj = {
    name:"techolas",
    number:100,
    tech:function(){
        console.log("hello"+" "+this.name);
        console.log("my number is"+" "+this.number);
    }
}
console.log(Nameobj);
console.log(Nameobj.name);
console.log(Nameobj.number);
console.log(Nameobj.tech());

//constuctor function
function myfun(name,age){
    console.log("my name is","",name," ","and my age is",age);
}
let obj1 = myfun("maya",20);
let obj2 = myfun("fathima",21);
let obj3 = myfun("hridya",22);

//
function confun(name,age){
    this.name = name
    this.age = age
}
let myobj1 = new confun("maya",20);
let myobj2 = new confun("hridya",21);
let myobj3 = new confun("neha",21);
console.log(myobj1);
console.log(myobj2);
console.log(myobj3);