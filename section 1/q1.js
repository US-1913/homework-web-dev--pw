let num1=58;
let num2=7;
let operator = "rwd";

// rwd = remainder when divided

if (operator=="+") {
    console.log(num1 + num2);
}
else if (operator=="-"){
    console.log( num1-num2);
    
}
else if (operator=="*"){
    console.log(num1*num2)
}
else if (operator=="/"){
    console.log(num1/num2)
}
else if (operator=="rwd"){
    console.log(num1%num2)
}
else{
    console.log("invalid operator or number");
    
}