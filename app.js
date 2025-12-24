// // -----------Chapter no 21 to 25---------

// // Question no 1

// var firstName = prompt("Enter first name:");
// var lastName = prompt("Enter last name:");
// var fullName = firstName + " " + lastName;

// document.write("Hello " + fullName);

// // Question no 2

// var mobile = prompt("Enter your favorite mobile phone model:");
// document.write("My favorite phone is: " + mobile + "<br>");
// document.write("Length of string: " + mobile.length);

// // Question no 3

var word = "Pakistani";
document.write("Index of 'n': " + word.indexOf("n"));

// // Question no 4

// var text = "Hello World";
// document.write("Last index of 'l': " + text.lastIndexOf("l"));

// // Question no 5

// var word = "Pakistani";
// document.write("Character at index 3: " + word.charAt(3));

// // Question no 6

// var firstName = prompt("Enter first name:");
// var lastName = prompt("Enter last name:");

// var fullName = firstName.concat(" ", lastName);
// document.write("Hello " + fullName);

// // Question no 7

// var city = "Hyderabad";
// var newCity = city.replace("Hyder", "Islam");
// document.write(newCity);

// // Question no 8

// var message = "Ali and Sami are best friends. They play cricket and football together.";
// var newMessage = message.replace(/and/g, "&");
// document.write(newMessage);

// // Question no 9

// var str = "472";
// var num = Number(str);

// document.write("Value: " + num + "<br>");
// document.write("Type: " + typeof num);

// // Question no 10

// var input = prompt("Enter some text:");
// document.write(input.toUpperCase());

// // Question no 11

// var input = prompt("Enter some text:");
// var words = input.toLowerCase().split(" ");

// for (var i = 0; i < words.length; i++) {
//   words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
// }

// document.write(words.join(" "));

// // Question no 12

// var num = 35.36;
// var str = num.toString().replace(".", "");
// document.write(str);

// // Question no 13

// var username = prompt("Enter username:");

// for (var i = 0; i < username.length; i++) {
//   var code = username.charCodeAt(i);
//   if (code === 33 || code === 44 || code === 46 || code === 64) {
//     alert("Please enter a valid username!");
//     break;
//   }
// }

// // Question no 14

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var search = prompt("Enter item to search:").toLowerCase();
// var found = false;

// for (var i = 0; i < A.length; i++) {
//   if (A[i].toLowerCase() === search) {
//     found = true;
//     document.write(search + " is available at index " + i);
//     break;
//   }
// }

// if (!found) {
//   document.write(search + " is not available.");
// }

// // Question no 15

// var password = prompt("Enter password:");
// var hasAlpha = false;
// var hasNum = false;

// if (password.length < 6 || !isNaN(password.charAt(0))) {
//   alert("Invalid password!");
// } else {
//   for (var i = 0; i < password.length; i++) {
//     var code = password.charCodeAt(i);
//     if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) hasAlpha = true;
//     if (code >= 48 && code <= 57) hasNum = true;
//   }

//   if (hasAlpha && hasNum) {
//     alert("Valid password!");
//   } else {
//     alert("Invalid password!");
//   }
// }

// // Question no 16

// var university = "University of Karachi";
// var arr = university.split("");

// for (var i = 0; i < arr.length; i++) {
//   document.write(arr[i] + "<br>");
// }

// // Question no 17

// var input = prompt("Enter some text:");
// document.write("Last character: " + input.charAt(input.length - 1));

// // Question no 18

// var str = "The quick brown fox jumps over the lazy dog";
// var count = (str.toLowerCase().match(/the/g) || []).length;

// document.write("Occurrences of 'the': " + count);
