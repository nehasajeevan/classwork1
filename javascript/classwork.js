//1 to 10

// let i = 1;
// while(i<=10){
//     console.log(i);
//     i++;
// }


//even num 1 to 20

// let i = 1;
// while(i<=20){
//     if(i%2===0){
//         console.log(i);
//     }
//     i++;
// }



//sum num 1 to 10

// let i = 1;
// let sum = 0;
// while(i<=10){
//     sum +=i;
//     i++;
// }
// console.log(sum);



//factorial of num

// let n = 5;      //1*2*3*4*5=120
// let i = 1;
// let fact = 1;
// while(i<=n){
//     fact *=i;
//     i++
// }
// console.log(fact);


//fibonacci

// let n = 10;
// let a = 0;
// let b = 1;
// while(a<=n){
//     console.log(a);
//     let temp = a;
//     a = b;
//     b = temp+b;
// }

//fibbinacci in do while

// let i = 1;
// let n = 5;
// let f = 1;
// do{
//     f*=i;
//     i++;
// }
// while(i<=n);
// console.log(f);





// function myfunction(a,b){
//     console.log(a*b);
// }
// myfunction(10,5);


// function myfunction(x,y){
//     return x*y;
// }
// let z = myfunction(10,20);
// console.log(z);


let myInterval = setInterval(()=>{
    console.log("hello");
},1000);

clearInterval(myInterval);