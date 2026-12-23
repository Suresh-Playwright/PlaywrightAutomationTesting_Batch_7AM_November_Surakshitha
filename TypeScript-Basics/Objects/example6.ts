type Student={
    name: string;
    age:number;
    course:string;
    displayDetails() : void;

};

const student:Student={
    name:"Suresh",
    age:27,
    course:"Playwright",
    displayDetails() {
        console.log(this.name);
        console.log(this.age);
    },

}
student.displayDetails()