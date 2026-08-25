let salary = 500000
let Years_of_experience = 7 //in years

if(Years_of_experience>=10){
    console.log(`your salary     ${salary}
bonous          20%
final salary    ${(salary * 20/100)+salary}`);
    
}
else if(Years_of_experience>=5){
    console.log(`your salary     ${salary}
bonous          10%
final salary    ${(salary * 10/100)+salary}`);
    
}
else if(Years_of_experience>=2){
    console.log(`your salary     ${salary}
bonous          5%
final salary    ${(salary * 5/100)+salary}`);
    
}
else if(Years_of_experience<2){
    console.log(`your salary     ${salary}`);
    
}

