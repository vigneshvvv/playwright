interface Student{
    name: string;
    age:number;
    course:string
}

interface Sports{
    game: string;
    play(): void;
}

class college implements Student,Sports{
    name: string = "Arun";
    age: number = 18;
    course: string = "EEE";
    game: string = "Cricket";

    play(): void {
        console.log("Working")
    }
}

let cl = new college();
cl.play()





let student1: Student = {
    name:"Arun",
    age:22,
    course: "TS"
}

interface calculator{
    add(a: number, b:number): number;
    sub(a: number, b:number): number;
}

let cal: calculator = {
    add(a, b) {
        return  a+b
    },
    sub(a, b) {
        return a-b;
    }
}


console.log(cal.add(10,20))
console.log(cal.sub(30,40))

interface Login{
    username:string
    password:string

    login(): void;
}

let userN: Login = {
    username: "admin",
    password: "admin123",

    login(){
        console.log("Login success")
    }
}

class LoginPage implements Login{
    username: string =  "admin"
    password: string = "admin"

    login(): void {
        console.log("working")
    }


}