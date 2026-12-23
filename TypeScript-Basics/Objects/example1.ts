let employee ={
    name:"Suresh",
    age:27,
    role:"Automation Test Engineer",
    company:"Amazon"
}
console.log(employee)

console.log(Object.keys(employee))
console.log(Object.values(employee))
console.log(Object.entries(employee))

let {name,age,role,company}=employee;
console.log(name);
console.log(age);
console.log(role);
console.log(company)
