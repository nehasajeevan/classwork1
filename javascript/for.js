//for loop

 let i;
 for(i=1;i<=5;i++){
     console.log(i);
}

console.log("break");

//for of

let x = [1,2,3,4,5,6];
for (i of x){
    console.log(i+1);
}

console.log("break");

let a = [100,2,3,4,5,6];
for(i of a){
    if(i%2==0){
        console.log(i);
    }
}


console.log("break");

//for in

let z = {name:"neha",place:"kannur",age:21}
for(i in z){
    console.log(i,z[i]);
}


console.log("break");

let b = [1,2,3,3,4,5,6,6];
for(let i in b){
    console.log(b[i],i);
}

console.log("break");


//=========================


let c = [1,2,3,3,4,5,6,6];
for(let i of c){
    if(i%2==0){
        console.log(i);
    }
}


console.log("break");

let d = [2,17,32,8,10];
for(i of d){
    if(i >=10){
        console.log(i);
    }
}