let electricity=150
let a=electricity-100
let b=electricity-200
if (electricity>=0 && electricity<=100){
    console.log(`your electricity bill for this month is ${electricity*5}`);
}
else if (electricity>100 && electricity<=200){
    console.log(`your electricity bill for this month is ${(100*5)+(a*7)}`);   
}
else if (electricity>200){
    console.log(`your electricity bill for this month is ${(100*5)+(100*7)+(b*10)}`);   
}