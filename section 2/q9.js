let num1 = 3
let num2 = 5
let num3 = 5

if(num1>num2 && num1>num3){
    console.log(`${num1} is the greatest of all Number`);  
}
else if(num2>num1 && num2>num3){
    console.log(`${num2} is the greatest of all Number`);  
}
else if(num3>num1 && num3>num2){
    console.log(`${num3} is the greatest of all Number`);  
}
else{
    console.log("all are equal");
}