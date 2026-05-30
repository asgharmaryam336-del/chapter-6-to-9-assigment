//problem 1
let a = 10;
document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write("--------------------------------<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br>");

//problem 2
var a2 = 2, b = 1;
var result = --a2 - --b + ++b + b--;

document.write("a is " + a);
document.write("<br>b is " + b);
document.write("<br>result is " + result);

//problem 3
let userName = prompt("Enter your name:");
alert("Hello " + userName + "! Welcome to our website");


//problem 5
let num = prompt("Enter a number for multiplication table:", 5);
num = Number(num); // String ko number mein convert karo

document.write("<h3>Multiplication Table of " + num + "</h3>");
for (let i = 1; i <= 10; i++) {
    document.write(num + " x " + i + " = " + (num * i) + "<br>");
}



//problem 6
// a) Take 3 subjects name
let sub1 = prompt("Enter 1st subject name:");
let sub2 = prompt("Enter 2nd subject name:");
let sub3 = prompt("Enter 3rd subject name:");

// b) Total marks 100 each
let totalEach = 100;

// c & d) Take obtained marks
let marks1 = +prompt("Enter marks for " + sub1);
let marks2 = +prompt("Enter marks for " + sub2);
let marks3 = +prompt("Enter marks for " + sub3);

// e) Calculate total and percentage
let totalMarks = totalEach * 3;
let obtainedTotal = marks1 + marks2 + marks3;
let percentage = (obtainedTotal / totalMarks) * 100;

// Show in table
document.write("<h1>Marks Sheet</h1>");
document.write("<table border='1'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + sub1 + "</td><td>" + totalEach + "</td><td>" + marks1 + "</td><td>" + marks1 + "%</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>" + totalEach + "</td><td>" + marks2 + "</td><td>" + marks2 + "%</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>" + totalEach + "</td><td>" + marks3 + "</td><td>" + marks3 + "%</td></tr>");
document.write("<tr><th></th><th>" + totalMarks + "</th><th>" + obtainedTotal + "</th><th>" + percentage.toFixed(0) + "%</th></tr>");
document.write("</table>")