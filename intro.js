console.log("Hello world")

//variables -Its a memory location used to store data
// let - this is used for values that can be changed
// const - this is used for values that cannot be changed
// var - this is an old way of declaring variables

let city = "Nairobi"
console.log(city)

let age = 25
console.log(age)    

const id = 12345
console.log(id)

let fullName = "John Doe"
console.log(fullName)

//data types

//string - a collection of characters (a-z) enclosed in quotes " "
let school = "Letscode"
console.log(school)

//number -  numerical values
let price = 1000
console.log(price)

//boolean - a value that can be either true or false
let isAdult=true
console.log(isAdult)

let isAdmin=false
console.log(isAdmin)    

//Array - a list of items enclosed in square brackets [ ]
let fruits=["apple", "banana", "orange"]
console.log(fruits)

let marks=[80, 90, 85, 95]
console.log(marks)

//object - a collection of key-value pairs enclosed in curly braces { }
let student ={
    name:"John",
    age: 25,
    location:"Nairobi",
    isStudent: true
}
console.log(student)

let car ={
    make: "Toyota",
    model: "Corolla",
    year: 2020
}
console.log(car)




//null - a value that represents the absence of any object value
//undefined - a value that represents the absence of a value

//operators - symbols used to perform operations on variables and values

//Arithmetic operators - used to perform mathematical operations and calculations
let a = 10
let b = 3
console.log(a + b) //addition
console.log(a - b) //subtraction
console.log(a * b) //multiplication
console.log(a / b) //division
console.log(a % b) //modulus  or remainder
console.log(a ** b) //exponentiation (a raised to the power of b)

//comparison operators - used to compare two values and return a boolean value (true or false)
let x=8
let y=10
console.log(x == y) //equal to
console.log(x != y) //not equal to
console.log(x < y) //less than
console.log(x > y) //greater than
console.log(x <= y) //less than or equal to
console.log(x >= y) //greater than or equal to

//logical operators - used to combine multiple boolean expressions and return a boolean value
//AND Operators (&&) - returns true if both expressions are true, all conditons must be true
let age1=20
let hasID=true  
console.log(age1 >=18 && hasID) //true

let age2=16
let hasId=false
console.log(age2 >=18 && hasId) //false

//OR Operators (||) - returns true if at least one expression is true, only one condition must be true
let studentAge=16
let hasParentPermission=false
console.log(studentAge >=18 || hasParentPermission) //false 

//Increment and Decrement Operators - used to increase or decrease the value of a variable by 1
//Increment Operator (++) - increases the value of a variable by 1
let num=10
num++
console.log(num) //11

//decrement Operator (--) - decreases the value of a variable by 1
let j=20
j--
console.log(j) //19

//String operators  we use the + sign to combine two or more strings together
let name="John"
console.log("Hello " + name)

