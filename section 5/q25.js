let age = 3
let number_of_ticket = 3

if (age<12) {
    console.log(100*number_of_ticket);
}
else if (age<=59) {
    console.log(200*number_of_ticket);
}
else if (age>59) {
    console.log(120*number_of_ticket);
}
else {
    console.log("invalid age");
}
