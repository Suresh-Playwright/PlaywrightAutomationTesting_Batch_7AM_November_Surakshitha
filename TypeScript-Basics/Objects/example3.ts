let employee ={
    name:"Suresh",
    age:27,
    role:"Automation Test Engineer",
    company:"Amazon"
}
console.log(employee)
// Dot Notation

console.log(employee.name)

// Bracket Notation
console.log(employee["company"])

// Update the Values

employee.name="Suresh.A"

console.log(employee.name)

delete employee.company
console.log(employee)