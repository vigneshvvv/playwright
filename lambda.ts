function add(a: number, b:number){
    return a+b;
}

const addN = (a: number, b:number) => {
    return a+b
}

const addN1 = (a: number, b:number) =>  a+b

console.log(addN(232,232))

let numbers = [10,20,30,40,50]
let result =[]

for (let n of numbers){
    result.push(n*2)
}

console.log(result)

let result1 = numbers.map(n => n*2)
console.log(result1)

let names = ["arun", "Kumar", "Arvind"]

let result2 = names.map(name => name.toUpperCase())
console.log(result2)

let students = [
    {name: "Arun", mark: 80},
    {name: "Arvind", mark: 60},
    {name: "Kumar", mark: 75}
]

let nameData = []
for( let s of students){
    nameData.push(s.name)
}

console.log(nameData)

let result3 = students.map(s => s.name)
console.log(result3)