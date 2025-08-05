// Question ______________________no 1


var a = 10;

document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write(".................................................<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br>");



// Question_______________________________no 2


var a = 2, b = 1;

// Step-by-step calculation:
var result = --a - --b + ++b + b--;
// result =   1  -   0  +  1  +  1
//         =        1  +  1  +  1
//         =             3

document.write("a is " + a + "<br>");       // a = 1 (because --a)
document.write("b is " + b + "<br>");       // b = 0 (because b-- made it 0 after use)
document.write("result is " + result + "<br>");



// Question__________________________no 3


// var userName = prompt("Bisma");
// document.write("Hello " + Bisma + "! Welcome.");





// Question _____________________________________no 4 and 5





var number = 5; // no prompt, fixed number

document.write("Multiplication table of " + number + "<br><br>");

document.write(number + " x 1 = " + (number * 1) + "<br>");
document.write(number + " x 2 = " + (number * 2) + "<br>");
document.write(number + " x 3 = " + (number * 3) + "<br>");
document.write(number + " x 4 = " + (number * 4) + "<br>");
document.write(number + " x 5 = " + (number * 5) + "<br>");
document.write(number + " x 6 = " + (number * 6) + "<br>");
document.write(number + " x 7 = " + (number * 7) + "<br>");
document.write(number + " x 8 = " + (number * 8) + "<br>");
document.write(number + " x 9 = " + (number * 9) + "<br>");
document.write(number + " x 10 = " + (number * 10) + "<br>");


// Question _____________________________no 6

// a) Get subject names
var subject1 = prompt("Enter 1st subject name:");
var subject2 = prompt("Enter 2nd subject name:");
var subject3 = prompt("Enter 3rd subject name:");

// b) Total marks per subject
var totalMarks = 100;

// c) Get obtained marks
var marks1 = +prompt("Enter marks obtained in " + subject1 + ":");
var marks2 = +prompt("Enter marks obtained in " + subject2 + ":");
var marks3 = +prompt("Enter marks obtained in " + subject3 + ":");

// d) Calculate totals and percentage
var total = totalMarks * 3;
var obtained = marks1 + marks2 + marks3;
var percent1 = (marks1 / totalMarks) * 100;
var percent2 = (marks2 / totalMarks) * 100;
var percent3 = (marks3 / totalMarks) * 100;
var overallPercent = (obtained / total) * 100;

// e) Show table using document.write
document.write("<table border='1' cellpadding='10'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>" + totalMarks + "</td><td>" + marks1 + "</td><td>" + percent1 + "%</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarks + "</td><td>" + marks2 + "</td><td>" + percent2 + "%</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarks + "</td><td>" + marks3 + "</td><td>" + percent3 + "%</td></tr>");
document.write("<tr><th>Total</th><th>" + total + "</th><th>" + obtained + "</th><th>" + overallPercent.toFixed(0) + "%</th></tr>");
document.write("</table>");
