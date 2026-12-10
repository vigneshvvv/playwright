let numbers: number[]=[10,20,30,40,50];

console.log(numbers[4])
numbers.push(60)
console.log(numbers)

numbers.pop();
console.log(numbers)

console.log(numbers.length)

numbers.unshift(5)
console.log(numbers)

numbers.shift()
console.log(numbers)

numbers[1] = 15
console.log(numbers)

console.log(numbers.includes(30))

// numbers.splice(indextoinsert, numbertodelete, valuetoinsert)
numbers.splice(2,0,20)
console.log(numbers)

// to delete a number
numbers.splice(2, 1)
console.log(numbers)

console.log(numbers.indexOf(40))