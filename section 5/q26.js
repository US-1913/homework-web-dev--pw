/** 
 * 1. Burger → ₹150 
 * 2. Pizza → ₹250 
 * 3. Pasta → ₹180 
 * 4. Sandwich → ₹120
*/


let choice = 1
let quantity=2
switch (choice) {
    case 1:
        console.log(`your final bill is${150*quantity}`);
        break
    case 2:
        console.log(`your final bill is${250*quantity}`);
        break
    case 3:
        console.log(`your final bill is${180*quantity}`);
        break
    case 4:
        console.log(`your final bill is${120*quantity}`);
        break
    default:
        break
}