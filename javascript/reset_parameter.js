//reset parameter(...)

function addnumber(...n){
    console.log(n)
}
addnumber(10,20,30,40)

//=====================
function sumfunction(...num){
    let sum = 0;
    for(let i of num){
        sum+=i
    }
    return sum
}
console.log(sumfunction(5,10,15))