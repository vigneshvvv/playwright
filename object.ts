let user = {
    name: "Ram",
    age: 22,
    course: "ts",
    marks: 85
}

console.log(user.course)
user.course = "typeScript"
console.log(user)

user.city = "Chennai"
console.log(user)

delete user.age

console.log(use