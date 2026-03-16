//without callback function  

//named function

// function greet(){
//     console.log("without callback");
// }

// function start(){
//     greet();
// }
// start();


//with callback

// function greet(name){
//     console.log("hello," + name);
// }
// function start(x){
//     x("techolas");
// }
// start(greet);


//anonymous function using callback


// function calculate(a,b,call){
//     call(a+b);
// }

// calculate(5,10,function(result){
//     console.log(result);
// })


//set timeout

// setTimeout(()=>{
//     console.log("A");
// },5000);

// setTimeout(()=>{
//     console.log("B");
// },1000);



//=================================

// console.log("start");

// setTimeout(function(){
//     console.log("middle");
// },2000);

// console.log("end");



//callback

// function task(callback){
//     console.log("task started");

//     setTimeout(()=>{
//         console.log("task finished");
//         callback();
//     },1000);
// }

// task(()=>{
//     console.log("next work started");
// });



//callback hell


// setTimeout(()=>{
//     console.log("login done");

//     setTimeout(()=>{
//         console.log("profile loaded");

//         setTimeout(()=>{
//             console.log("dashboard loaded");
//         },1000);

//     },2000);

// },3000);


//===========================================================

//second question

// console.log("start");

// setTimeout(()=>{
//     console.log("end");
// },2000);


//third question

// setTimeout(()=>{
//     console.log("2");

//     setTimeout(()=>{
//         console.log("4");

//         setTimeout(()=>{
//             console.log("6");
//         },1000);

//     },1000);

// },1000);


//fourth second

// setTimeout(()=>{
//     console.log("loading...");

//     setTimeout(()=>{
//         console.log("done!");

//     },3000);

// },1000);



// function printnumbers(){
//     for (let i = 1; i <=3; i++){
//         setTimeout(()=>{
//             console.log(i);
//         }, i*1000);
//     }
// }
// printnumbers();


// function even(){
//     let delay = 1000;

//     for (let i = 2; i <=6; i+=2){
//         setTimeout(()=>{
//             console.log(i);
//         },delay);
//         delay += 1000;
//     }
// }

// even();




function step1(callback){
    setTimeout(()=>{
        console.log("step 1 complete");
        callback();
    },1000);
}

function step2(callback){
    setTimeout(()=>{
        console.log("step 2 complete");
        callback();
    },3000);
}


function step3(callback){
    setTimeout(()=>{
        console.log("step 3 complete");
        callback();
    },1000);
}

step1(function(){
    step2(function(){
        step3(function(){
            console.log("all steps done");
        });
    });
});