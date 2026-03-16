//if else
let age = 20;
if(age>=18){
    console.log("eligible for vote");
}
else{
    console.log("not eleigible for vote");
}

//else if
let mark = 75;
if (mark>=90){
    console.log("Grade A");
}
else if(mark>=60){
    console.log("Grade B");
}
else{
    console.log("Fail");
}

//third one

let age1 = 20;
let examID = true;
if(age1>=18 && examID){
    console.log("allowed");
}
else{
    console.log("not allowed");
}

//fourth

let n = 2;
if(n%2==0){
    console.log("even number:" + n);
}
else{
    console.log("odd number:" + n);
}

//nested if

let age2 = 20;
if( age2>=18){
    if(age<=60){
        console.log("working age");
    }
}
else{
    console.log("not working age");
}