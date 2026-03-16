// async function test(){
//     return "hello";
// }
// test().then(function(result){
//     console.log(result);
// });

//===============================
// function order(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("food order here!!!")
//         },3000);
//     });
// }

// async function checkstatus(){
//     console.log("waiting order!!!!!!!!!!");

//     const message = await order();
//     console.log(message)
// }
// checkstatus()

//=============
// function getdata(){
//     return new Promise(function(resolve){
//         setTimeout(function(){
//             resolve("Get data!!!!!!!!");
//         },2000);
//     });
// }

// async function loaddata() {
//     console.log("take a Data.....");

//     let result = await getdata()
//     console.log(result);
// }
// loaddata();

//======================
// function checkage(age){
//     return new Promise((resolve)=>{
//         setTimeout(()=>resolve(age),2000);
//     });
// }

// async function voteeligible() {
//     const myage = await checkage(20);

//     if (myage >= 18){
//         console.log("you can vote");
//     }
//     else{
//         console.log("you can't vote");
//     }
// }
// voteeligible()


//=========================================
// function getmark(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>resolve(64),2000);
//     });
// }

// async function showresult() {
//     const marks = await getmark();

//     if(marks >= 50){
//         console.log("you are full pass");
//     }
//     else if(marks >= 40){
//         console.log("you are just pass");
//     }
//     else{
//         console.log("you are fail");
//     }
// }
// showresult();


//============================
function checkrain(){
    return new Promise((resolve)=>{
        const israining = true;
        setTimeout(()=>
        resolve(israining),2000);
    });
}

async function planrain() {
    const raining = await checkrain();

    if (raining===true){
        console.log("rain");
    }
    else{
        console.log("not rain");
    }
}

planrain()