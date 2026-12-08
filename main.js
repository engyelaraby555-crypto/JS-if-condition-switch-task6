let grade = prompt("what is your grade");
if(grade >= 90){
    document.write("A")
}
else if(grade >= 80){
    document.write("B")
}
else if(grade >= 70){
    document.write("C")
}
else if(grade >= 50){
    document.write("D")
}
else{
    document.write("F");
}
//leap year
let year = prompt("check leap year");
if(year % 400 === 0){
    document.write("this is a leap year")
}
else if(year % 100 === 0){
    document.write("this is not leap year")
}
else if(year % 4 === 0){
    document.write("this is a leap year");
}
else{
    document.write("this is not leap year");
}
//switch
let dayNumber = prompt("what is the dayNumber");
switch(dayNumber){
    case "1":
        document.write("saturday");
        break;
    case "2":
        document.write("sunday");
        break;
    case "3":
        document.write("Monday");
        break;
    case "4":
        document.write("tuesday");
        break;
    case "5":
        document.write("wednessday");
        break;
    case "6":
        document.write("thursday");
        break;            
    default:
        document.write("invalid day");            

}




    
