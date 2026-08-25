let student_marks = 100
if (student_marks>=0 && student_marks<=100){
    if (student_marks>90){
        console.log("grade A");
    }
    else if (student_marks>80){
        console.log("grade B");
    }
    else if (student_marks>70){
        console.log("grade C");
    }
    else if (student_marks>60){
        console.log("grade D");
    }
    else if (student_marks>40){
        console.log("grade E");
    }
    else{
        console.log("fail");
    }
}
else if (student_marks<0){
    console.log("marks cannot be below 0");
    
}
else{
    console.log("marks cannot be above 100");
}