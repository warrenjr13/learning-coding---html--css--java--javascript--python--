//console.log(`Hello World`);
//console.log(`I like pizza!`)

//window.alert(`This is an alert!`)
//window.alert(`I like pizza!`)

document.getElementById(`bigheading`).textContent = `Hello`;
document.getElementById(`paragraph`).textContent = `This is a paragraph.`;

//variables
//1. declaration   let x;
//2. initialization   x = 5;
//3. assignment   x = 10;

let x;
x = 5;
let y = 10;
let age = 19;
let price = 9.99;

console.log(typeof x);
console.log(typeof y);
console.log(typeof age);
console.log(typeof price);

console.log(x);
console.log(y);
console.log(`You are ${age} years old.`);
console.log(`The price is $${price}.`);

let online = true;
let offline = false;

console.log(`Bro is online: ${online}`);
console.log(`Bro is offline: ${offline}`);

//arithmetic operators = operans (value, variable, etc.) + operator (+, -, *, /, %, etc.) = expression (result of the operation)

let students = 30;

//students = students + 1;

let studentstopowerof2 = students ** 2; //students to the power of 2
console.log(studentstopowerof2);

let extrastudents = students % 7; //remainder of students divided by 7
console.log(extrastudents);

//augmented assignment operators = operans (value, variable, etc.) + operator (+=, -=, *=, /=, %=, **=) = expression (result of the operation)

console.log(students);

students += 1; //students = students + 1;
console.log(students);

students *= 2; //students = students * 2;
console.log(students);

students /= 2; //students = students / 2;
console.log(students);

students -= 1; //students = students - 1;
console.log(students);

students **= 2; //students = students ** 2;
console.log(students);

students %= 7; //students = students % 7;
console.log(students);

students++; //students = students + 1;
console.log(students);

students--; //students = students - 1;
console.log(students);

students = +5; //students = +5; students = 5;
console.log(students);

//operators precedence = parentheses, exponents, multiplication, division, addition, subtraction

let result = 10 + 5 * 2;
console.log(result);

/*
OPERATORS PRECEDENCE
1. Parentheses ()
2. Exponents **
3. Multiplication *
4. Division /
5. Modulus %
6. Addition +
7. Subtraction -
*/

//How to accept user input in JavaScript?

//1. EASY WAY = window.prompt() method

let username;

username = window.prompt(`What is your name?`);

console.log(`Hello, ${username}!`);

//2. professional way = HTML form + JavaScript event listener

document.getElementById(`mysubbmit`).onclick = function () {
  let user = document.getElementById(`input`).value;
  console.log(
    `Hello, ${user}! You must be new here. I'm ${username}, nice to meet you!`,
  );
  document.getElementById(`bigheading`).textContent = `Hello, ${user}!`;
};

//type conversion = converting a value from one type to another

let f;
let j;
let z;

f = 0; //number
j = 3;
z = `jeff`; //boolean

f = Boolean(f); //number
j = String(j); //string
z = Number(z); //number
console.log(` initially f was a number. f is now ${f} ${typeof f}.`);
console.log(` initially j was a number. j is now ${j} ${typeof j}.`);
console.log(` initially z was a string. z is now ${z} ${typeof z}.`);

//const = constant variable. It cannot be reassigned. It is used to store values that should not be changed.

const pi = 3.14;
let radius = Number(window.prompt(`Enter the radius of the circle:`));

let area = pi * radius ** 2;
console.log(
  `The area of the circle is ${area}. ${(22 / 7) * radius ** 2} is an approximation of the area of the circle.`,
);

//counter program

const decreasebtn = document.getElementById(`decrease`);
const increasebtn = document.getElementById(`increase`);
const resetbtn = document.getElementById(`resetbtn`);
const countlabel = document.getElementById(`label`);

let count = 0;

increasebtn.onclick = function () {
  count++;
  countlabel.textContent = count;
};

decreasebtn.onclick = function () {
  count--;
  countlabel.textContent = count;
};

resetbtn.onclick = function () {
  count = 0;
  countlabel.textContent = count;
};

//math

console.log(Math.PI);
console.log(Math.E);

let xx = 3.99;
let yy = 2;
let zz;

zz = Math.round(xx);
console.log(zz);

zz = Math.floor(xx);
console.log(zz);

zz = Math.ceil(xx);
console.log(zz);

zz = Math.trunc(xx);
console.log(zz);

zz = Math.pow(xx, 2);
console.log(zz);

zz = Math.sqrt(xx);
console.log(zz);

zz = Math.log(xx);
console.log(zz);

zz = Math.sin(xx);
console.log(zz);

zz = Math.cos(xx);
console.log(zz);

zz = Math.tan(xx);
console.log(zz);

zz = Math.abs(xx);
console.log(`${zz} absolute value`);

zz = Math.sign(xx);
console.log(`${zz} the sign of the integer`);

let max = Math.max(xx, yy, zz);
let min = Math.min(xx, yy, zz);

console.log(max, min);

//create random number

const mini = 50;
const maxi = 100;

let randomnumber;

document.getElementById(`randomgen`).onclick = function () {
  randomnumber = Math.floor(Math.random() * (maxi - mini + 1)) + mini;

  document.getElementById(`randomnumlabel`).textContent = randomnumber;
};

//IF STATEMENT

const minage = 18;

let userage;
const userAge = document.getElementById(`userAge`);

document.getElementById(`agereview`).onclick = function () {
  userage = Number(userAge.value);
  if (userage >= minage) {
    document.getElementById(`age`).textContent = `You are an adult!`;
  } else {
    document.getElementById(`age`).textContent = `You are still a young child!`;
  }
};

//checked property

const subscribe = document.getElementById(`subscribe`);
const Visa = document.getElementById(`Visa`);
const Mastercard = document.getElementById(`Mastercard`);
const Mpesa = document.getElementById(`Mpesa`);
const PayPal = document.getElementById(`PayPal`);
const cardsubmit = document.getElementById(`cardsubmit`);
const cardlabel = document.getElementById(`cardlabel`);

cardsubmit.onclick = function () {
  if (subscribe.checked) {
    message = `You are subscribed!`;
  } else {
    message = `You are not subscribed!`;
  }

  if (Visa.checked) {
    message += ` You are paying with Visa!`;
  } else if (Mastercard.checked) {
    message += ` You are paying with Mastercard!`;
  } else if (PayPal.checked) {
    message += ` You are paying with PayPal!`;
  } else if (Mpesa.checked) {
    message += ` You are paying with Mpesa!`;
  } else {
    message += ` No payment method selected.`;
  }

  cardlabel.textContent = message;
};

//ternery operator

let age2 = 20;

(age2) =>
  16
    ? console.log(`you are old enough to drive?`)
    : console.log(`you are too young to drive`);

//switch
let day = 1;

switch (day) {
  case 1:
    console.log(`it is sunday`);
    break;
  case 2:
    console.log(`it is monday`);
    break;
  case 3:
    console.log(`it is tuesday`);
    break;
  case 4:
    console.log(`it is wednesday`);
    break;
  case 5:
    console.log(`it is thursday`);
    break;
  case 6:
    console.log(`it is friday`);
    break;
  case 7:
    console.log(`it is saturday`);
    break;
  default:
    console.log(`pizza is not a day`);
}

//string methods

let person = `Warren    `;
let phone = `123-456-7890`;

console.log(person.charAt(0)); //returns the first character
console.log(person.length); //returns the length of the string
console.log(person.trim()); //removes any white space
console.log(person.indexOf(`r`)); //returns the first occurence of `r`
console.log(person.lastIndexOf(`r`)); //returns the last occurence of `r`
console.log(person.startsWith(`W`)); //check if it starts with a `W`
console.log(person.includes(`h`)); //checks if it includes a `h`
console.log(phone.replaceAll(`-`, `/`)); //replaces all `-` with `/`
console.log(phone.padStart(15, `0`)); //adds `0's` to the front till it is 15 characters long
console.log(phone.padEnd(15, `0`));

//string slicing = creating a substring from a potion of another string
// string.slice(start,end);

console.log(person.slice(0, 3)); //returns `War`
console.log(person.slice(-6));

//method chaining
// call one method after another in on continuous line of code

let human1 = window.prompt(`enter your username: `);

human1 = human1.trim();
let letter = human1.charAt(0);
letter = letter.toUpperCase();

let extrachars = human1.slice(1);
extrachars = extrachars.toUpperCase();
human1 = letter + extrachars;

console.log(human1);

//---method chaining---

human1 =
  human1.trim().charAt(0).toUpperCase() + human1.trim().slice(1).toUpperCase();

console.log(human1);

//logical operators
// AND = &&
// OR = ||
// NOT = !

const temp = 500;
const sunny = true;

if (temp > 15 && temp <= 30) {
  console.log(`The weather is good!`);
} else {
  console.log(`The weather is bad!`);
}

if (temp < 15 || temp >= 30) {
  console.log(`The weather is good!`);
} else {
  console.log(`The weather is bad!`);
}

if (!sunny) {
  console.log(`it is cloudy`);
} else {
  console.log(`it is sunny`);
}

//= assignment operator
// == comparison
// === srtict comparison (compares if they are the same value and data type)
// != inequality operator
// !== srict inequality operator

//while loop

while (human1.toLowerCase() === `blyat` || human1 === null) {
  console.log(`you did't enter an name appropriate name!`);
  human1 = window.prompt(`try entering again`);
}

console.log(`Hello ${human1}`);

//do while

/*
let j=0;
do {
  console.log(`this is a do while loop`);
  j++;
}while(j<5);
*/

//for loop

for (let k = 0; k <= 5; k++) {
  console.log(`hello!!!!!!\n`);
}

//number guessing game

const minguess = 50;
const maxguess = 100;
const answer = Math.floor(Math.random() * (maxguess - minguess + 1) + minguess);

let attempts = 0;
let guess;
let running = true;

while (running) {
  guess = window.prompt(`Guess a number between ${minguess} and ${maxguess}!`);
  guess = Number(guess);

  if (isNaN(guess)) {
    window.alert(`Please enter a valid number!`);
  } else if (guess < minguess || guess > maxguess) {
    window.alert(`Please enter a number between 1 and 100!`);
  } else {
    attempts++;

    if (guess < answer) {
      window.alert(`Too low. Try again!`);
    } else if (guess > answer) {
      window.alert(`Too high. Try again!`);
    } else {
      window.alert(
        `Correct. The answer was ${guess}. It took you ${attempts} attempts!`,
      );
      running = false;
    }
  }
}

//function- a section of reusable code
//          declare once and use anywhere
//          call the function to execute the code

function happybirthday() {
  console.log(`Happy birthday to you!`);
  console.log(`Happy birthday to you!`);
  console.log(`Happy birthday to you!`);
  console.log(`Happy birthday dear ${username}...!`);
  console.log(`You are ${age} years old!`);
}
happybirthday();

function add(a, b) {
  return a + b;
}

function isEven() {
  return j % 2 === 0 ? true : false;
}

console.log(add(12, 15));

//variable scope - where a variable is recorgnized
//                 and accessible(local <declared in a function> vs global <declared outside a function>)
function function1() {
  let l = 1;
  console.log(l);
}
function function2() {
  let l = 2;
  console.log(k);
}

//temperature convertion mini-project

const temp_input = document.getElementById(`temp-input`);
const toFahrenheit = document.getElementById(`toFahrenheit`);
const toCelsius = document.getElementById(`toCelsius`);
const temp_answer = document.getElementById(`temp-answer`);

let tempConvert;

function convert() {
  if (toFahrenheit.checked) {
    tempConvert = Number(temp_input.value);
    tempConvert = (tempConvert * 9) / 5 + 32;
    temp_answer.textContent = temp.toFixed(1) + `F`;
  } else if (toCelsius.checked) {
    tempConvert = Number(temp_input.value);
    tempConvert = (tempConvert - 32) * (5 / 9);
    temp_answer.textContent = temp.toFixed(1) + `C`;
  } else {
    temp_answer.textContent = "Select a unit";
  }
}

//arrays

let fruits = [
  `banana`,
  `apple`,
  `pineapple`,
  `orange`,
  `mango`,
  `watermelon`,
  `avocado`,
  `passion fruit`,
  `pawpaw`,
];

fruits.push(`coconut`); //adds to the end of an array
fruits.pop(); //removes the last element
fruits.unshift(`grapes`); //adds to the start of the array

console.log(fruits[1]);
console.log(fruits.length);
console.log(fruits.indexOf(`apple`));
console.log(fruits.indexOf(`bread`)); //returns negative 1(-1)

for (let fruit of fruits) {
  console.log(fruit);
} //displayes each element one at a time

fruits.sort(); //sort the elements in alphabetical order
fruits.sort().reverse(); //sorts the elements in reverse order

//two dimensional arrays

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

matrix[0][0] = `X`;
matrix[0][1] = `O`;
matrix[0][2] = `X`;

matrix[1][0] = `O`;
matrix[1][1] = `X`;
matrix[1][2] = `O`;

matrix[2][0] = `X`;
matrix[2][1] = `O`;
matrix[2][2] = `X`;

let matrix2 = [[1, 2, 3], [4, 5], [(6, 7, 8, 9)],[`batman`, `ironman`, `night wing`]];

for (let row of matrix) {
  const rowString = row.join(` `); //join each character but separate them by a space
  console.log(row);
}

//spread operator

let number = [];
let matrixmax = Math.max(...number);
let matrixmin = Math.min(...number);

let lettersSpread = [...human1].join("-");

console.log(lettersSpread, matrixmax, matrixmin);


//rest parameter- (...rest) allows a function work with a variable
//  number of arguments by building them into an array
// 
//                spread = expand an array into separate elements
//                rest = bundle separate elements into an array


function openFridge(...foods) {
  console.log(...foods);
}

function getFoods(...foods) {
  return foods;
}

const food1 = 'pizza';
const food2 = 'hamburger';
const food3 = 'hotdog';
const food4 = 'sushi';
const food5 = 'ramen';

openFridge(food1, food2, food3, food4, food5);

const foods = getFoods(food1, food2, food3, food4, food5); 

console.log(foods);

function sum(...numbers) {
  let result = 0;

  for (let number of numbers) {
    result += number;
  }
  return result;
}

function getAverage(...numbers) {
  let result = 0;

  for (let number of numbers) {
    result += number;
  }
  return result/numbers.length;
}


const total = sum(2,3,6,3,46,2,6);

console.log(`Your total is ${total}`);

const average = getAverage(2, 5, 235, 6, 234, 564, 234, 100);

console.log(`The average is ${average}`);


function combineStrings(...strings) {
  return strings.join(` `);
}

console.log(combineStrings(`Mr`, `Spongebob`, `Squarepants`, `III`));

///dice roller


const dice_input = document.getElementById(dice_input);
const dice_button = document.getElementById(dice_button);
const diceResult = document.getElementById(diceResult);
const diceImage = document.getElementById(diceImage);

function rollDice() {
  if
} //to continue the javascript tutorial. function is NOT complete


 
/*
const passwordbutton = document.getElementById("passwordbutton");
const passwordinput = document.getElementById("passwordinput");

const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y","Z","a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y","z","1","2","3","4","5","6","7","8","9","0"];
let x;
passwordlength=5;
const x=[];

passwordbutton.onclick(function(){
  for(i=0, x.length < passwordlenghth,i++){
    x[i]= letters[math.floor(math.random()*letters.length-1)];
  }
  passwordinput = (x[0]+x[1]+x[2]+x[3]+x[4]);
});
*/

/*
Summary of sulotion(i was stuck)

Files changed: website/javascript.js/website/javascript.js#L1-L400), website/html.html/website/html.html#L1-L400)
Root cause: several DOM ID / variable typos and incorrect API usage caused runtime exceptions that stopped the script early.
Issues & Fixes

Main blocker: document.getElementById('big heading') (invalid id with space) → fixed to bigheading. See website/javascript.js/website/javascript.js#L118).
Counter broken: lebel typo + handlers referenced increase/label instead of declared increasebtn/countlabel → fixed to label id in HTML and increasebtn/decreasebtn/resetbtn + countlabel in JS. See website/javascript.js#L153-L171/website/javascript.js#L153-L171).
Random generator: used randomnum but declared randomnumber, and formula missed +1 → unified to randomnumber = Math.floor(Math.random()*(maxi - mini + 1)) + mini. See website/javascript.js#L230-L235/website/javascript.js#L230-L235).
Age check: used number(userAge) (wrong), => (arrow) instead of >=, and getElementsById → fixed to userage = Number(userAge.value), if (userage >= minage), and document.getElementById('age'). See website/javascript.js#L247-L255/website/javascript.js#L247-L255).
Subscribe / radios: checkbox input had no id and labels duplicated element ids → added id="subscribe" to the checkbox and changed labels to use for="..."; JS now builds a combined message (subscription + selected payment). See website/html.html#L39-L40/website/html.html#L39-L40) and website/javascript.js#L258-L270/website/javascript.js#L258-L270).
How to verify

Open website/html.html/website/html.html#L1) in a browser and test:
Submit a name → bigheading shows Hello, <name>!
Click increase/decrease/reset → counter updates (label).
Click generate random number → number between 50–100 appears.
Enter ages above/below 18 and click click for age review → age label updates.
Toggle Subscribe, pick a payment radio, click submit → cardlabel shows subscription + payment method.
If you want, I can open the page and run these checks in your environment and report back.
*/

//This is a comment. It is not executed by the computer. It is only for humans to read. It is used to explain what the code does or to leave notes for other developers.

/* This is a multi-line comment. It can span multiple lines.
It is also not executed by the computer.
It is also used to explain what the code does or to leave notes for other developers. */
