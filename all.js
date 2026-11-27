// TODO: Create a function called sum. The function will take in a parameter and calculate all the numbers from 0 -> the parameter. You must check if the parameter is an integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowed to use methods (!Number.isInteger(n)) or regular expressions (.match(/cat/g)). Makesureto test your code effectively.
function sum(n) {
    if (typeof n !== "number" || n % 1 !== 0) {
        return "The value passed is not a number";
    }

    let total = 0;
    for (let i = 0; i <= n; i++) {
        total += i;
    }
    return total;
}
console.log (sum(5))
// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24
function factorial(n) {
    if (typeof n !== "number" || n % 1 !== 0 || n < 0) {
        return "The value passed is not a valid number";
    }

    let result = 1;
    for (let i = n; i > 1; i--) {
        result *= i;
    }
    return result;                    
}
console.log(factorial(4))


// TODO: Create a function called funkyMath . If this function is called with 2 arguments the function will subtract the first from the second. If the function is called with 3 arguments it will add all 3 numbers together. If the function is called with 4 arguments it will add together argument 1 and 2, 3 and 4 separately. Then divide them accordingly.
function funkyMath(a, b, c, d) {
    if (arguments.length === 2) {
        return b - a;
    }
    if (arguments.length === 3) {
        return a + b + c;
    }
    if (arguments.length === 4) {
        return (a + b) / (c + d);
    }
}
console.log (funkyMath(10, 3))
// TODO: Create a loop that will remove all the odd numbers from the array and add them to a new array. Use the current array [1, 2, 33, 45, 6, 44]. Bonus: arrange them from smallest to biggest.
const numbers = [1, 2, 33, 45, 6, 44];
const oddNumbers = [];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 !== 0) {
        oddNumbers.push(numbers[i]);
    }
}

oddNumbers.sort(function (a, b) {
    return a - b;
});
console.log(oddNumbers)
// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
const me = {
    firstName: "Zintle", 
    lastName: "Kibido",  
    age: 25,          
    favouriteColour: "grey",
    dreamCar: "Jeep" 
};
console.log(me)
// TODO: Create and add a new property and value of ‘favourite food’ to the object.
me.favouriteFood = "Pasta";

// TODO: Now delete the age property from the object.
delete me.age;
console.log(me)