let electricity=10000
let a=electricity-100
let b=electricity-200
let d=(100*5)+(100*7)+(b*10)
if (electricity>=0 && electricity<=100){
    console.log(`your electricity bill for this month is ${electricity*5}`);
}
else if (electricity>100 && electricity<=200){
    console.log(`your electricity bill for this month is ${(100*5)+(a*7)}`);   
}
else if (electricity>200){
    if (d>2000) {
        console.log(`unit ------> ${electricity}
actual electricity bill ---> ${d}
discount -----> 10%
final bill ${d-(d*0.1)}`);
    }
    else {
        console.log(`your electricity bill for this month is ${d}`)
    }
}