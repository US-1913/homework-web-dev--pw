let num1= 32
let num2= 32


/** if you want to do :
 *  addition =====> 1
 *  subytraction =====> 2
 *  multiplication =====> 3
 *  divison =====> 4
 *  modulus =====> 5*/


let opertor = 1

switch (opertor) {
    case 1:
        console.log(num1+num2);
        break
    case 2:
        console.log(num1-num2);
        break
    case 3:
        console.log(num1*num2);
        break
    case 4:
        console.log(num1/num2);
        break
    case 5:
        console.log(num1%num2);
        break
    default:
        break
}