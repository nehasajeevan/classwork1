// switch(expression){
//     case 1:
//         Code;
//         break;
//     case 2:
//         code;
//         break;
//     case 3:
//         code;
//         break;
//     default:
//         code;
// }




let day = 1;
switch(day){
    case 1:
        console.log("monday");
        break;
    case 2:
        console.log("tuesday");
        break;
    case 3:
        console.log("wednesday");
        break;
    case 4:
        console.log("thursday");
        break;
    case 5:
        console.log("friday");
        break;
    case 6:
        console.log("saturday");
        break;
    case 7:
        console.log("sunday");
        break;
    default:
        console.log("invalid day");
}



//problem

let choice = 3;
switch(choice){
    case 1:
        console.log("tea");
        break;
    case 2:
        console.log("coffee");
        break;
    case 3:
        console.log("juice");
        break;
    default:
        console.log("invalid choice");

}


//problem

let color = 3;
switch(color){
    case 1:
        console.log("green color");
        break;
    case 2:
        console.log("yellow color");
        break;
    case 3:
        console.log("red color");
        break;
    case 4:
        console.log("black color");
    default:
        console.log("invalid colors");
}

//problem using boolean

let x = 15;
switch(true){
    case x > 10:
        console.log("x is greater than 10");
        break;
    case x == 5:
        console.log("equal to 5");
        break;
    case x < 0:
        console.log("x is less than 0");
        break;
    default:
        console.log("x is unknown");
}



//problem with true

let age = 25;
switch(true){
    case age >= 18 && age <= 30:
        console.log("you are a young adult");
        break;
    case age >= 31 && age <= 50:
        console.log("you are an adult");
        break;
    case age > 50:
        console.log("you are senior");
        break;
    default:
        console.log("you are a minor");
}