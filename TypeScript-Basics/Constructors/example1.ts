class Employee
{
    name: string;
    salary:number;
    constructor(name:string,salary:number)
    {
        this.name=name;
        this.salary=salary;

    }
    display():void{
        console.log(this.name);
        console.log(this.salary)


    }
}
const emp= new Employee("Suresh",40000);
emp.display()