//nullish coalescing operator(??)
//value1 ?? value2 ;

//1.
let name = "techolas";
let displayname = name ?? "techolas";
console.log(displayname);

//2.
let age;
let displayage = age ?? 21;
console.log(displayage);

let num = null;
let displayvalue = num || 10;
console.log(displayvalue);

let num1 = 0;
let displayzero = num1 ?? 10;
console.log(displayzero);

let value2 = "";
let displaystring = value2 ?? "techolas";
console.log(displaystring);

//===================================
//example(explanation)---typical version
let value = null;
let display;
if(value === null || value === undefined){
    display = "techolas";
}
else{
    display = value;
}
console.log(display);
//simplified version of above code
let values = null;
let displays = values ?? "techolas";
console.log(displays);