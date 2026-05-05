// FUCNTIONS : these are reusable block of code that are meant to do a specific task.

// Type of function : function declaration, function expression, arrow function.

// FUNCTION DECLARATION: This is a function defined using a 'function' keyword and can be called before it is defined in the quote.
// function functionName(){
    // block of code
// }
function greetUser(name) {
    console.log("Hello " + name);
}

let fawaz = greetUser;

console.log(fawaz);

greetUser("Zainab");

// FUNCTION EXPRESSION: This is a function stored in a variable.
// const functionName = function() {
    // block of code
// }

const divide = function(a, b) {
    return a / b;
}

console.log(divide(10, 2));

// ARROW FUNCTION: This is a shorter syntax for writing a function.
// const functionName = () => {}
const square = (x) => {
    return x * x
}

console.log(square(5));



function greet(name) {
    console.log(`Hello ${name}`);
}

greet("Anate")

// note: 'name' is a parameter and a parameter is a placeholder while the "Anate" is an argument. Argument is the value we input into the parameter.

function add (a,b) {
    return a + b
}

let result = add (3,5)

console.log(result);

function checkEvenNumbers(numbers) {
    let evenNumbers = []

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            evenNumbers.push(numbers[i]);
        }
    }

    return evenNumbers
}

const m = checkEvenNumbers([1,2,3,4,5,6,7,8,9])

console.log("Even Numbers:", m);


// FUNCTION WITH PARAMETERS
function greetUser(name) {
    console.log("Hello " + name);
}

greetUser("Zainab");
greetUser("Micheal")

// FUNCTION WITH RETURN VALUE
function addNumber(a, b) {
    return a + b
}

console.log(addNumber(5, 3)); 


// CLASS WORK

// Function declaration
function bannedUser(Soup) {
    console.log("No " + Soup);
}

bannedUser("Chickensoup");

function Isreal(need) {
    console.log("need a" + need);
}
console.log(Isreal("Laptop"));

// Function expression
const multiply = function(x, y) {
    return x * y
} 

console.log(multiply(2, 5));

const remainer = function(d, e) {
    return d % e
}

console.log(10 % 2);

// Function
const subtract = (g, h) => {
    return g - h
}

console.log(subtract(15, 5));

const call = (greet, mum) => {
    return greet + mum
} 

console.log(call('good-morning ', 'Mum'));

const squares = (n) => 
    n * n 


console.log(squares(5))

// function declaration
// function functionName() {}

// expression 
// const functionName = function() {}

// Arrow function
// const functionName = () => {}


    const adds = function(w, f) {
        console.log(w + f);
    }

    adds(20, 34)

    const subs = (r, t) => {
        console.log(r - t);
    }

    subs(98, 47)