let math_marks = 90
let sci_marks = 90
let ss_marks = 79

if (math_marks>=40 && sci_marks>=40 && ss_marks>=40){
    let total = math_marks+sci_marks+ss_marks
    let average = total/3

    if (average>=75) {
        console.log("Distinction");
    }
    else if (average>=60) {
        console.log("First Division");
    }
    else if (average>=50) {
        console.log("Second Division");
    }
    else if(average<50){
        console.log("pass");
    }
}
else {
    console.log("fail");
    
}