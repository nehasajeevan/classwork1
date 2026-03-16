console.log("while loop");

let i = 1;
while(i<=5){
     console.log(i);
     i++
}

console.log("do while");
do{
    console.log(i);
    i++;
}
 while(i<=6);


console.log("break and continue"); //continue means skip that step

let x = 4;
for(let i=1;i<=10;i++){
    if(i===x){
        break;
    }
    console.log(i);
}

console.log("continue");

let a = 4;
for(let i=1;i<=10;i++){
    if(i===a){
        continue;
    }
    console.log(i);
}