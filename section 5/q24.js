let balance = 10000
let withdraw = 3000

if (withdraw>0 && withdraw < balance) {
    console.log(`withdraw successful
remaining balance = ${balance-withdraw}`);
}
else{
    console.log("enter the withdraw amount correctly");
}