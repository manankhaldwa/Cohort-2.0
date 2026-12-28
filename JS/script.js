"use strict";

const topics = [
  {
    name: "Variables and types",
    exercises: [
      {
        title: "Declare and reassign variables",
        run(console) {
          var a = "Harsh";
          let b = "Sheryians";
          const c = "School";

          console.log(a);
          console.log(b);
          console.log(c);

          a = "Update";
          b = "Update";
          // A const binding cannot be reassigned.

          console.log(a);
          console.log(b);
          console.log(c);



          {
              let harshh = "Sheryians";
              console.log(harshh);
          }
        },
      },
      {
        title: "Log values at different levels",
        run(console) {
          let name = "Manan";
          let age = 22;
          let city = "Jaipur!";

          console.log(name);
          console.info(age);
          console.warn(city);
        },
      },
      {
        title: "Greet a visitor with a prompt",
        run(console) {
          const name = prompt("What is your name?");
          if (name?.trim()) {
            console.log(`Welcome, ${name.trim()}!`);
          }
        },
      },
      {
        title: "Convert prompt input to a number",
        run(console) {
          const input = prompt("Enter age:");
          const ageOfUser = Number(input);

          if (input === null || input.trim() === "" || !Number.isFinite(ageOfUser) || ageOfUser < 0) {
            console.log("Enter a valid age.");
          } else {
            console.log(ageOfUser + 5);
          }
        },
      },
      {
        title: "Work with strings and template literals",
        run(console) {
          let msg = "I love Sheryians";
          console.log(msg.slice(2, 6));
          console.log(msg.split(" "));
          console.log(msg.replace("love", "study at"));

          let person = "Harsh";
          console.log(`Hey ${person}, welcome to JS!`);
          console.log(msg.includes("love"));
        },
      },
      {
        title: "Evaluate arithmetic expressions",
        run(console) {
          console.log(5 + 5);
          let p = 10;
          console.log(p);

          let q = (5 + 10) * 2;
          console.log(q);
        },
      },
      {
        title: "Inspect common data types",
        run(console) {
          let userage = 25;
          console.log(typeof userage);
          let username = "Manan";
          console.log(typeof username);
          let isStudent = true;
          console.log(typeof isStudent);
          let skills = ["JS", "HTML"];
          console.log(typeof skills); // "object"
          console.log(Array.isArray(skills)); // true
          skills = "JS";
          console.log(typeof skills);
          let user = { city: "Bhopal"};
          console.log(typeof user);
          let x = null;
          console.log(typeof x); // "object", even though null is a primitive
          let y;
          console.log(typeof y);
          let z = Symbol("id");
          console.log(typeof z);
        },
      },
    ],
  },
  {
    name: "Operators and control flow",
    exercises: [
      {
        title: "Observe type coercion and NaN",
        run(console) {
          let abc = 5 + " Manan";
          console.log(abc);

          console.log(null + 1);          //1
          console.log("5" + 3);           //53
          console.log("5" - 3);           //2
          console.log(true + false);      //1

          console.log(1 / 0);           // Infinity
          console.log(0 / 0);           // NaN
          console.log(Number("abc"));   // NaN
          console.log(undefined + 1);   // NaN
        },
      },
      {
        title: "Compare copying a primitive and sharing an object",
        run(console) {
          let xy = 5;
          let yz = xy;
          yz = 10;
          console.log(xy, yz);

          let obj1 = { name: "Harsh" };
          let obj2 = obj1;
          obj2.name = "Sheryians";
          console.log(obj1.name);
        },
      },
      {
        title: "Convert values with unary operators",
        run(console) {
          console.log("10" + 1);          //101
          console.log("10" - 1);          //9
          console.log(true + false);      //1
          console.log(!!"Sheryians");     // true

          // Unary plus converts the string to a number.
          let str = "42";
          let num = +str;
          console.log(num);   //42
        },
      },
      {
        title: "Choose an answer with a ternary",
        run(console) {
          let personAge = 17;
          let personmsg = personAge >= 18 ? "Adult" : "Minor";
          console.log(personmsg);
        },
      },
      {
        title: "Build a calculator with switch",
        run(console) {
          function calc(a, b, operator) {
            switch (operator) {
              case '+':
                return a + b;
              case '-':
                return a - b;
              case '*':
                return a * b;
              case '/':
                if (b === 0) {
                  return "Error: Cannot divide by zero";
                }
                return a / b;
              default:
                return "Error: Invalid operator";
            }
          }

          // Example usage:
          console.log(calc(10, 5, '+')); // 15
          console.log(calc(10, 5, '-')); // 5
          console.log(calc(10, 5, '*')); // 50
          console.log(calc(10, 5, '/')); // 2
          console.log(calc(10, 0, '/')); // Error: Cannot divide by zero
        },
      },
      {
        title: "Evaluate grade ranges with ternaries",
        run(console) {
          let studentMarks = 82;
          let grade = studentMarks >= 90 ? "Excellent"
                    : studentMarks >= 75 ? "Good"
                    : studentMarks >= 50 ? "Average"
                    : "Fail";
          console.log(grade); // Output: "Good"
        },
      },
      {
        title: "Assign a letter grade",
        run(console) {
          let marks = 69;

          if(marks >= 90 && marks <= 100) {
              console.log("A");
          } else if (marks >= 80 && marks < 90) {
              console.log("B");
          } else if (marks >= 70 && marks < 80) {
              console.log("C");
          } else if (marks >= 60 && marks < 70) {
              console.log("D")
          } else if (marks >= 50 && marks < 60) {
              console.log("E")
          } else if (marks >= 0 && marks < 50) {
              console.log("F");
          } else {
              console.log("Invalid Marks!");
          }
        },
      },
      {
        title: "Play rock, paper, scissors",
        run(console) {
          let player1 = "rock";
          let player2 = "scissors";

          if (player1 === player2) {
            console.log("Draw!");
          } else if (
            (player1 === "rock" && player2 === "scissors") ||
            (player1 === "paper" && player2 === "rock") ||
            (player1 === "scissors" && player2 === "paper")
          ) {
            console.log("Player 1 Wins!");
          } else if (
            (player2 === "rock" && player1 === "scissors") ||
            (player2 === "paper" && player1 === "rock") ||
            (player2 === "scissors" && player1 === "paper")
          ) {
            console.log("Player 2 Wins!");
          } else {
            console.log("Invalid choice! Use rock, paper, or scissors.");
          }
        },
      },
      {
        title: "Choose a login message",
        run(console) {
          let isLoggedIn = true;
          let isAdmin = false;

          if (isLoggedIn && isAdmin) {
            console.log("Welcome back, Admin! You have full access.");
          } else if (isLoggedIn && !isAdmin) {
            console.log("Welcome back, User! You are logged in.");
          } else if (!isLoggedIn && isAdmin) {
            console.log("Admin session expired. Please log in to access the dashboard.");
          } else {
            console.log("Please log in to continue.");
          }
        },
      },
      {
        title: "Give weather advice with switch",
        run(console) {
          let weather = "rainy";
          switch (weather) {
            case "sunny":
              console.log("Wear sunglasses, a light t-shirt, and sunscreen.");
              break;
            case "rainy":
              console.log("Grab a raincoat, waterproof boots, and an umbrella.");
              break;
            case "cold":
              console.log("Wear a warm jacket, gloves, and a scarf.");
              break;
            case "cloudy":
              console.log("Wear a light sweater or long-sleeve shirt.");
              break;
            case "windy":
              console.log("Wear a windbreaker jacket.");
              break;
            default:
              console.log("Check the forecast and dress comfortably!");
          }
        },
      },
      {
        title: "Validate and classify an age",
        run(console) {
          let input = prompt("Enter Your Age");
          let ageOfUser = Number(input);

          if(input === null || input.trim() === "" || !Number.isFinite(ageOfUser) || isNaN(ageOfUser) || ageOfUser < 0) {
              console.log("Invalid age! Please enter the correct positive number.");
          } else if (ageOfUser <= 12) {
              console.log("Kid");
          } else if (ageOfUser <= 17) {
              console.log("Teen");
          } else if (ageOfUser <= 60) {
              console.log("Adult");
          } else {
              console.log("Senior");
          }
        },
      },
    ],
  },
  {
    name: "Loops",
    exercises: [
      {
        title: "Count from 1 to 10",
        run(console) {
          for (let i = 1; i <= 10; i++) {
              console.log(i);
          }
        },
      },
      {
        title: "Print even numbers from 2 to 20",
        run(console) {
          for(let i = 2; i <= 20; i += 2) {
              console.log(i);
          }
        },
      },
      {
        title: "Reverse a string by index",
        run(console) {
          let n = "Manan";
          let reverseString = "";
          for(let i = n.length - 1; i >= 0; i--) {
            reverseString += n[i];
          }
          console.log(reverseString);
        },
      },
      {
        title: "Sum an array with for...of",
        run(console) {
          const numbers = [1, 4, 5, 6, 4];
          let sum = 0;
          for (const num of numbers) {
            sum += num;
          }
          console.log(sum);
        },
      },
      {
        title: "Read each character with for...of",
        run(console) {
          const usrname = "Aarav";
          for (const char of usrname) {
            console.log(char);
          }
        },
      },
      {
        title: "Read object keys with for...in",
        run(console) {
          let users = {name: "Manan", age: 32};
          for(let key in users) {
            console.log(key, users[key]);
          }
        },
      },
      {
        title: "Skip a value with continue",
        run(console) {
          const numbers = [1, 3, 5, 7 ,9];
          for (const num of numbers) {
            if (num === 3) {
              continue; // Skips the rest of the loop for 3
            }
            console.log(num);
          }
        },
      },
      {
        title: "Guess a number with while",
        run(console) {
          const secretNumber = Math.floor(Math.random() * 10) + 1;
          let guess = null;

          while (guess !== secretNumber) {
            const input = prompt("Guess a whole number from 1 to 10:");
            if (input === null) {
              console.log("Game cancelled.");
              break;
            }

            guess = Number(input);
            if (!Number.isInteger(guess) || guess < 1 || guess > 10) {
              alert("Enter a whole number from 1 to 10.");
            } else if (guess !== secretNumber) {
              alert(guess > secretNumber ? "Too high!" : "Too low!");
            } else {
              console.log("Correct! You guessed the number.");
            }
          }
        },
      },
      {
        title: "Draw a left-aligned triangle",
        run(console) {
          const rows = 5;
          for (let i = 1; i <= rows; i++) {
            let pattern = "";
            for (let j = 1; j <= i; j++) {
              pattern += "* ";
            }
            console.log(pattern);
          }
        },
      },
      {
        title: "Draw a centered pyramid",
        run(console) {
          const rows = 5;
          for (let i = 1; i <= rows; i++) {
            let pattern = "";
            // Add spaces
            for (let s = 1; s <= rows - i; s++) {
              pattern += " ";
            }
            // Add stars
            for (let j = 1; j <= 2 * i - 1; j++) {
              pattern += "*";
            }
            console.log(pattern);
          }
        },
      },
      {
        title: "Sum an array with forEach",
        run(console) {
          const numbers = [2, 4, 6, 8, 10];
          let sum = 0;
          numbers.forEach((num) => {
            sum += num;
          });
          console.log(sum);
        },
      },
      {
        title: "Sum only even entries with forEach",
        run(console) {
          const numbers = [1, 2, 3, 2, 6, 4, 8, 11, 10];
          let sum = 0;
          numbers.forEach((num) => {
            if (num % 2 === 0) {
              sum += num;
            }
          });
          console.log(sum); // Output: 32
        },
      },
    ],
  },
  {
    name: "Functions",
    exercises: [
      {
        title: "Calculate BMI with parameters and return",
        run(console) {
          function calculateBMI (weight, height){
            let bmi = weight / (height * height);
            return bmi;
          }
          let myBMI = calculateBMI (70, 1.75);
          console.log(myBMI);
        },
      },
      {
        title: "Supply a default parameter",
        run(console) {
          function greet (name = "Manan") {
            console.log(`Hello ${name}`);
          }
          greet();
        },
      },
      {
        title: "Sum arguments with rest and reduce",
        run(console) {
          let nums = [1, 3, 4, 3];
          function sum(...nums){
            return nums.reduce((acc, val) => acc + val, 0);
          }
          console.log(sum(...nums));
        },
      },
      {
        title: "Sum arguments with rest and a loop",
        run(console) {
          function sumAll(...numbers){
            let total = 0;
            for(let num of numbers){
              total += num;
            }
              return total;
            }
          console.log(sumAll(10, 5, 15));
        },
      },
      {
        title: "Remember a count with a closure",
        run(console) {
          function outer(){
            let count = 0;
            return function(){
              count++;
              console.log(count);
            };
          }

          let counter = outer();
          counter();
          counter();
          counter();
        },
      },
      {
        title: "Return a multiplier function",
        run(console) {
          function createMultiplier(factor){
            return function(number){
              return number * factor;
            }
          }
          const double = createMultiplier(2);
          console.log(double(5));
          const triple = createMultiplier(3);
          console.log(triple(5));
        },
      },
      {
        title: "Log even numbers with a callback",
        run(console) {
          function logEvenNumbers(number){
            number.forEach(function(num) {
              if(num % 2 === 0){
                console.log(num);
              }
            });
          }
          logEvenNumbers([1, 2, 3, 4, 5, 6]);
        },
      },
      {
        title: "Log even numbers with for...of",
        run(console) {
          function logEvenNumbers(number){
            for(const num of number) {
              if(num % 2 === 0){
                console.log(num);
              }
            }
          }
          logEvenNumbers([1, 2, 3, 4, 5, 6]);
        },
      },
      {
        title: "Add one tax rate with a pure function",
        run(console) {
          function addTax(price, taxRate){
            const tax = price * (taxRate / 100);
            return price + tax;
          }
          console.log(addTax(100, 18));
        },
      },
      {
        title: "Add CGST and SGST with a pure function",
        run(console) {
          function addTax(price, cgstRate, sgstRate){
            const cgst = price * (cgstRate / 100);
            const sgst = price * (sgstRate / 100);
            return price + cgst + sgst;
          }
          console.log(addTax(1000, 9, 9)); // 1180
        },
      },
      {
        title: "Run a function immediately with an IIFE",
        run(console) {
          (function(){
            console.log("Welcome Manan");
          }) ();
        },
      },
      {
        title: "Pass a text transformer as a callback",
        run(console) {
          const transformText = (text, transformerFn) => {
            return transformerFn(text);
          }
          const toUpper = (str) => str.toUpperCase();
          console.log(transformText("hello World", toUpper));
        },
      },
    ],
  },
  {
    name: "Arrays",
    exercises: [
      {
        title: "Print a list of student names",
        run(console) {
          let student = ["Manan", "Priya", "Khushi"];
          for(const num of student){
            console.log(num);
          }
        },
      },
      {
        title: "Keep even numbers with filter",
        run(console) {
          let nums = [1, 2, 3, 4, 5, 6];
          let even = nums.filter(
            n => n % 2 === 0
          );
          console.log(even);
        },
      },
      {
        title: "Transform prices with map",
        run(console) {
          const prices = [100, 250, 500, 1200];
          const pricesWithGST = prices.map(function(price) {
            return price * 1.18;
          });
          console.log(pricesWithGST); // [118, 295, 590, 1416]
        },
      },
      {
        title: "Total payroll with reduce",
        run(console) {
          const salaries = [35000, 45000, 60000, 80000];
          const totalPayroll = salaries.reduce(function(total, currentSalary) {
            return total + currentSalary;
          }, 0);
          console.log(totalPayroll); // 220000
        },
      },
      {
        title: "Find the first student with grade A",
        run(console) {
          let students = [
            {name: "Manan", grade: "A"},
            {name: "Sarthak", grade: "B"},
            {name: "Satwik", grade: "C"},
            {name: "Harsh", grade: "D"}
          ]

          const firstTopStudent = students.find(function(student){
            return student.grade === "A";
          });

          console.log(firstTopStudent);
        },
      },
      {
        title: "Reverse an array in place",
        run(console) {
          function reverseArray(revarr){
            let left = 0;
            let right = revarr.length - 1;  // 8

            while (left < right) {
              const temp = revarr[left];
              revarr[left] = revarr[right];
              revarr[right] = temp;

              left++;
              right--;
            }
            return revarr;
          }

          const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
          console.log(reverseArray(nums));
        },
      },
      {
        title: "Sort ages numerically",
        run(console) {
          const ages = [1, 4, 2, 9, 6];
          ages.sort(function(a, b){
            return a - b;
          });
          console.log(ages);
        },
      },
      {
        title: "Destructure the first two ages",
        run(console) {
          const ages = [1, 4, 2, 9, 6];
          const [first, second] = ages;
          console.log(first);  // 1
          console.log(second); // 4
        },
      },
      {
        title: "Check for any failing grade with some",
        run(console) {
          const mark = [40, 30, 55, 70];
          const hasFailed = mark.some(function(mark) {
            return mark < 40;
          });
          console.log(hasFailed); // true
        },
      },
      {
        title: "Copy and extend an array with spread",
        run(console) {
          const nums = ["a", "b", "c"];
          const newArr = [...nums, 99]; // Spread to copy & add
          console.log(newArr);
        },
      },
    ],
  },
  {
    name: "Objects",
    exercises: [
      {
        title: "Create a book and access its properties",
        run(console) {
          let book = {
            title : "Harry Potter",
            author : "Manan Khaldwa",
            price : 1299
          }

          // 2. Access properties using both dot and bracket
          console.log(book.title);
          console.log(book["title"]);
        },
      },
      {
        title: "Read nested properties",
        run(console) {
          const userdata = {
            name: "Aarav Sharma",
            age: 24,
            address: {
              street: "42 MI Road",
              city: "Jaipur",
              state: "Rajasthan",
              pinCode: "302001",
              location: {
                latitude: 26.9124,
                longitude: 75.7873
              }
            }
          };
          console.log(userdata.address.city);
          console.log(userdata.address.location);
        },
      },
      {
        title: "Destructure properties by name",
        run(console) {
          const userdata = {
            name: "Aarav Sharma",
            age: 24,
            address: {
              street: "42 MI Road",
              city: "Jaipur",
              state: "Rajasthan",
              pinCode: "302001",
              location: {
                latitude: 26.9124,
                longitude: 75.7873
              }
            }
          };

          const { name, age } = userdata;
          console.log(name);
          console.log(age);
        },
      },
      {
        title: "Loop over keys and values with Object.entries",
        run(console) {
          const userdata = {
            name: "Aarav Sharma",
            age: 24,
            address: {
              street: "42 MI Road",
              city: "Jaipur",
              state: "Rajasthan",
              pinCode: "302001",
              location: {
                latitude: 26.9124,
                longitude: 75.7873
              }
            }
          };

          Object.entries(userdata).forEach(function([key, value]) {
            console.log(`${key}:`, value);
          });
        },
      },
      {
        title: "Convert an object to key-value pairs",
        run(console) {
          const userdata = {
            name: "Aarav Sharma",
            age: 24,
            address: {
              street: "42 MI Road",
              city: "Jaipur",
              state: "Rajasthan",
              pinCode: "302001",
              location: {
                latitude: 26.9124,
                longitude: 75.7873
              }
            }
          };

          const userdataArray = Object.entries(userdata);
          console.log(userdataArray);
        },
      },
      {
        title: "Make a shallow copy with spread",
        run(console) {
          const userdata = {
            name: "Aarav Sharma",
            age: 24,
            address: {
              street: "42 MI Road",
              city: "Jaipur",
              state: "Rajasthan",
              pinCode: "302001",
              location: {
                latitude: 26.9124,
                longitude: 75.7873
              }
            }
          };

          const userdataCopy = {...userdata};
          console.log(userdataCopy);
        },
      },
      {
        title: "Make an independent deep copy",
        run(console) {
          const userdata = {
            name: "Aarav Sharma",
            age: 24,
            address: {
              street: "42 MI Road",
              city: "Jaipur",
              state: "Rajasthan",
              pinCode: "302001",
              location: {
                latitude: 26.9124,
                longitude: 75.7873
              }
            }
          };

          const deepcopy = structuredClone(userdata);
          deepcopy.address.city = "Delhi";
          console.log(userdata.address.city);   // Jaipur
          console.log(deepcopy.address.city);   // Delhi
        },
      },
      {
        title: "Use optional chaining on nested properties",
        run(console) {
          const userdata = {
            name: "Aarav Sharma",
            age: 24,
            address: {
              street: "42 MI Road",
              city: "Jaipur",
              state: "Rajasthan",
              pinCode: "302001",
              location: {
                latitude: 26.9124,
                longitude: 75.7873
              }
            }
          };

          console.log(userdata?.name);
          console.log(userdata?.address?.city);
          console.log(userdata?.address?.location?.latitude);
          console.log(userdata?.contact?.email); // undefined
        },
      },
      {
        title: "Use a variable as an object key",
        run(console) {
          let keyPerson = "Contact";
          let personName = {
            [keyPerson] : "Kartik"
          }
          console.log(personName);
        },
      },
    ],
  },
];

const topicSelect = document.querySelector("#topic");
const exerciseSelect = document.querySelector("#exercise");
const source = document.querySelector("#source");
const output = document.querySelector("#output");
const runButton = document.querySelector("#run");
const exerciseStatus = document.querySelector("#exercise-status");

function populateSelect(select, labels) {
  select.replaceChildren(...labels.map((label, index) => new Option(label, index)));
}

function selectedTopic() {
  return topics[Number(topicSelect.value)];
}

function selectedExercise() {
  return selectedTopic().exercises[Number(exerciseSelect.value)];
}

function showExercise() {
  const { title, run } = selectedExercise();
  const [, ...body] = run.toString().split("\n");
  source.textContent = body.slice(0, -1).map(line => line.replace(/^ {10}/, "")).join("\n");
  exerciseStatus.textContent = title;
  output.textContent = "Select Run exercise to see the result.";
  output.classList.remove("error");
}

function showTopic() {
  populateSelect(exerciseSelect, selectedTopic().exercises.map(exercise => exercise.title));
  showExercise();
}

function formatValue(value) {
  if (typeof value === "object" && value !== null) {
    return JSON.stringify(value, null, 2);
  }
  return String(value);
}

function runExercise() {
  const messages = [];
  const record = (...values) => messages.push(values.map(formatValue).join(" "));
  output.classList.remove("error");
  try {
    selectedExercise().run({ log: record, info: record, warn: record });
  } catch (error) {
    messages.push(`${error.name}: ${error.message}`);
    output.classList.add("error");
  }
  output.textContent = messages.length ? messages.join("\n") : "Finished without output.";
}

populateSelect(topicSelect, topics.map(topic => topic.name));
showTopic();
topicSelect.addEventListener("change", showTopic);
exerciseSelect.addEventListener("change", showExercise);
runButton.addEventListener("click", runExercise);
