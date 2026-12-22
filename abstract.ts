abstract class Employee{
    name: string;
    salary: number;

    constructor(name: string, salary: number){
        this.name = name
        this.salary = salary
    }

    abstract work(): void;
    displayDetails(){
        console.log("Name: ", this.name)
        console.log("salary: ",this.salary)
    }

}

class Developer extends Employee{
    work(): void {
        console.log("Writing code")
    }
}

let emp = new Developer("Arun", 20000);
emp.displayDetails()
emp.work()
