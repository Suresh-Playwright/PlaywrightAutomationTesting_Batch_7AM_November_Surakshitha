class  Student
{
    name : string="Suresh";
    age:number=27;

    displayDetails():void{
        console.log(this.name)
        console.log(this.age)
    }
}
const student= new Student();
student.displayDetails();