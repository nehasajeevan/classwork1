try{
    let x= 10/0;
    console.log(x);
}
catch(error){
    console.log("error",error);
}
finally{
    console.log("finally");
}


try{
    let y = "hello";
    console.log(y);
}
catch(error){
    console.log("error",error);
}


try{
    let x = 10/2;
    console.log(y);
}
catch(error){
    console.log("the code says",error.message);
}
finally{

}