let num1 = 54
let num2 = 0
let operator = "/"

//  rwd = remainder when divided

switch (operator) {
    case "+":
        console.log(num1+num2);
        break;
    case "-":
        console.log(num1-num2);
        break;
    case "*":
        console.log(num1*num2);
        break;
    case "/":
        if (num2!=0) {
            console.log(num1/num2);
        }
        else{
            console.log("can't divide by 0");
            
        }
        break;
    case "rwd":
        console.log(num1%num2);
        break;
    default:
        console.log("illogical operator");
        break;
}