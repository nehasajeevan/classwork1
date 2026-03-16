// let mypromise = new Promise(function(resolve,reject){
//     console.log("data.............");

//     setTimeout(()=>{
//         let success = true;

//         if(success){
//             resolve("success");
//         }
//         else{
//             reject("error");
//         }
//     },1000);
// });

// mypromise
// .then(function(result){
//     console.log("success:",result);
// })
// .catch(function(error){
//     console.log("error:",error);
// });
// console.log("hiii");

//=====================
// let promise = new Promise(function(resolve,reject){
//     let x = 5;
//     if(x > 0){
//         resolve("x is +ve number");
//     }
//     else{
//         reject("x is -ve number");
//     }
// });

// promise
// .then(function(msg){
//     console.log(msg);
// })
// .catch(function(error){
//     console.log(error);
// });

//=============================
// let Mypromise = new Promise(function(resolve,reject){
//     let age = 19;
//     if (age > 18){
//         resolve("student is adult");
//     }
//     else{
//         reject("student is minor");
//     }
// });

// Mypromise
// .then(function(msg){
//     console.log(msg);
// })
// .catch(function(error){
//     console.log(error);
// });

//===============================
// const MYpromise = new Promise((resolve,reject)=>{
//     const succes = false;
//     if(succes){
//         resolve("operation successfull");
//     }
//     else{
//         reject("somethng went wrong.");
//     }
// });

// MYpromise
// .then((data)=>
// console.log(data))           //true
// .catch((error)=>
// console.log(error))         //false
// .finally(()=>
// console.log("done!"));     //all

//=========================================
//.to check if you are a minor or an adult
//1.
// const checkage = (age) =>{
//     return new Promise((resolve,reject) =>{
//         if (age >= 18){
//             resolve("success: yor are an adult");
//         }
//         else{
//             reject("error:you are a minor");
//         }
//     });
// };

// checkage(20)
// .then((message) => console.log(message))
// .catch((error) => console.log(error));

//2.
// let Checkage = new Promise((resolve,reject) =>{
//     let age = 20;
//     if (age >= 18){
//         resolve("success:you are an adult");
//     }
//     else{
//         reject("error:you are a minor");
//     }
// });

// Checkage
// .then((message) => console.log(message))
// .catch((error) => console.log(error));

//
// let checkAge = new Promise((resolve,reject) =>{
//     let age = 70;
//     if (age < 18 && age > 1){
//         resolve("you are a minor");
//     }
//     else if (age >=18 && age <60){
//         resolve("you are an adult");
//     }
//     else if (age >= 60){
//         resolve("you are a senior");
//     }
//     else{
//         reject("invalid age");
//     }
// });
// checkAge
// .then((message) => console.log(message))
// .catch((error) => console.log(error));

//////////promise chain
// let p = new Promise(function(resolve){
//     resolve(5);
// });
// p
// .then(function(value){
//     return value + 5;
// })
// .then(function(result){
//     console.log(result);
// });

// //=========
// function step1() {
//     return new Promise(function(resolve){
//         setTimeout(function(){
//             console.log("step 1 done");
//             resolve();
//         },1000);
//     });
// }

// function step2(){
//     return new Promise(function(resolve){
//         setTimeout(function(){
//             console.log("step 2 done");
//         },1000);
//     });
// }

// function step3(){
//     return new Promise(function(resolve){
//         setTimeout(function(){
//             console.log("step 3 done");
//             resolve();
//         },1000);
//     });
// }

// step1()
// .then(step2)
// .then(step3);

//=============================
function first(){
    return new Promise(function(resolve){
        resolve(10);
    });
}

function second(value){
    return new Promise(function(resolve){
        resolve(value + 20);
    });
}

function third(value){
    return new Promise(function(resolve){
        resolve(value + 30);
    });
}

first()
.then(second)
.then(third)
.then(function(result){
    console.log(result);
});