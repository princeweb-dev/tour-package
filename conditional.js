// If statement 

// var num = Number(prompt("Enter a Number: "));
// if(num>0){
//     document.writeln(`${num} is Positive`);
// }
// if (num<0)
//     document.writeln(`${num} is Negative`);
// if (num==0)
//     document.writeln(`${num} is Zero`);


//  if else statement (Work on two condition)
//  if(num>0){
//     document.writeln(`${num} is Positive`);
//  }

//  else{
//     document.writeln(`${num} is Negative`);
//  }



// if (num > 0) {
//   document.writeln(${num} is Positive <br>);
//   if (num % 2 == 0) {
//     document.writeln(${num} is Even Number<br>);
//   } else {
//     document.writeln(${num} is Odd Number <br>);
//   }
// } else {
//   document.writeln(${num} is Negative <br>);
//   if (num % 2 == 0) {
//     document.writeln(${num} is Even Number <br>);
//   } else {
//     document.writeln(${num} is Odd Number <br>);
//   }
// }

// Wap accept two integer and check whether they equal or not 

// var num1 = Number(prompt("Enter a Number: "));
// var num2 = Number(prompt("Enter a Number: "));
// if(num1==num2){
//     document.writeln(`It is equal`)
// }
// else{
//     document.writeln(`It is not equal`)
// }


// Wap to check even or odd 
// var num = Number(prompt("Enter a Number: "));
// if (num %2===0){
//     document.writeln(`${num} is even Number`)
// }
// else{
//     document.writeln(`${num} is odd Number`)
// }

// WAP to num is pos or neg 
// var num = Number(prompt("Enter a Number: "));
// if (num>=0){
//     document.writeln(`${num} is positive `)
// }
// else{
//     document.writeln(`${num} is Negative `)
// } 

// Wap to check elgible for vote or not 
// var age = Number(prompt("Enter your age: "));
// if (age>=18){
//      document.writeln(`${age} is eligible for vote `)
//  }
//  else{
//    document.writeln(`${age} is not elegible for vote`)
//  }

// var a = Number(prompt("Enter the first number: "))
// var b = Number(prompt("Enter the second number: "))
// var c = Number(prompt("Enter the third number: "))
// if(a<b)
// if(a<c)
// {
//     document.writeln(`${a} is smallest`)
// }
// else{
//     document.writeln(`${c} is smallest`)
// }
// else{
//     if(b<c)
//     {document.writeln(`${b} is smallest`)}

// else{
//     document.writeln(`${c} is smallest`)
// }}

// var temp = Number(prompt("Enter the temp. in C: "))
// if(temp<35){
//     if(temp<10){
//         document.writeln(`Too cold`);
//     }else{
//         document.writeln(`Normal cold`)
//     }
// }
// if (temp < 45){
//     document.writeln(`Normal hot`);}
//     else{
//     document.writeln(`Extreme hot`);
//     }


// If else if ladder staemnt 
// marks = Number(prompt("Enter your marks : "))
// if (marks >= 0 && marks < 40) {
//     document.writeln("Fail");

// } else if(marks >= 40 && marks <50) {
//     document.writeln("Grade C");

// } else if(marks >= 50 && marks <60) {
//     document.writeln("Grade C+");
// }else if(marks >= 60 && marks <70) {
//     document.writeln("Grade B");
// }else if(marks >= 70 && marks <80) {
//     document.writeln("Grade B+");
// }else if(marks >= 80 && marks <90) {
//     document.writeln("Grade A");
// }else if(marks >= 90 && marks <100) {
//     document.writeln("Grade A+");
// }else{
//     document.writeln("Invalid makrs...")
// }


// var choice = Number(
//   prompt(
//     "Calculate Some Calculations\n1.Addition\n2.Subtraction\n3.Multiplication\n4.Division\n5.Remainder\n,"
//   )
// );

// var num1 = Number(prompt("Enter First Number  : "));
// var num2 = Number(prompt("Enter Second Number : "));
// switch (choice) {
//   case 1:
//     document.writeln(`Sum of ${num1} + ${num2} = ${num1 + num2}`);
//     break;
//   case 2:
//     document.writeln(`Sub of ${num1} - ${num2} = ${num1 - num2}`);
//     break;
//   case 3:
//     document.writeln(`Mul of ${num1} * ${num2} = ${num1 * num2}`);
//     break;
//   case 4:
//     document.writeln(`Div of ${num1} / ${num2} = ${num1 / num2}`);
//     break;
//   case 5:
//     document.writeln(`Rem of ${num1} % ${num2} = ${num1 % num2}`);
//     break;
//   default:
//     document.writeln("Invalid Case....");
// }

let choice = Number(prompt(`Tour Package
1. Shimla
2. Spiti
3. Manali
4. Tungnath
5. Kedarnath`));

switch (choice) {
    case 1:
        document.writeln(`Shimla = 4N/5D, Price= 9000/-`);
        break;

    case 2:
        document.writeln(`Spiti = 5D/4N, Price = 15999`);
        break;
    case 3:
        document.writeln(`Manali = 5D/4N, Price = 12999`);
        break;
    case 4:
        document.writeln(`Tungnath = 5D/4N, Price = 5999`);
        break;
    case 5:
        document.writeln(`kedarnath = 5D/4N, Price = 14999`);
        break;
    default:
        document.writeln("Invalid Package...")
}