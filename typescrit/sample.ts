let firstName: string = "Vignesh"
let id: number = 10
let isAvailable: boolean = true

console.log(firstName)
console.log(id)

id = 20

console.log(id)

const userId: number = 20

let a: number = 10
let b: number = 20

let c = a+b
console.log(c)
console.log("The result of addition is", a+b)
console.log(a-b)
console.log(a*b)
console.log(a/b)

console.log(a++)
console.log(a)

console.log(++a)

console.log(a--)
console.log(a)

let cw = 10;
let d = "10";


console.log(cw == d)
console.log(cw === d)

let isLoggedIn = true

if(isLoggedIn){
    console.log("logged in")
}else{
    console.log("login Failed")
}

let isAllowed = false

if(isLoggedIn || isAllowed){
    console.log("you are permitted")
}
else{
    console.log("Access Denied")
}

let day = "Mon"

if(day == "Mon"){
    console.log("start of the week")
}else if(day == "Tue"){
    console.log("Second day")
}else{
    console.log("just a normal day")
}

switch(day){
    case "Mon":
        console.log("Start");
        break;
    case "Tue":
        console.log(2);
        break;
    case "Wed":
        console.log(3);
        break;
    default:
        console.log("Default day")
}

let number = 11;

let result = number%2 === 0 ? "Even" : "Odd"
console.log(result)
