export class User{
    name?:string;
    email?:string;
    role?:string;
    phone?:string;
    password?:string;
    address?:string;
    age?:number;
    gender?:string;
    bloodgroup?:string;
}
 
export class userLogin{
    email?:string;
    password?:string;
}
 
export class UserData{
    userID?:number;
    name?:string;
    email?:string;
    role?:string;
    phone?:string;
    password?:string;
    address?:string;
    age?:number;
    gender?:string;
    bloodgroup?:string;
 
    constructor(userID:number,name:string,email:string,role:string,phone:string,password:string,address:string,age:number,gender:string,bloodgroup:string)
    {
        this.userID=userID;
        this.name=name;
        this.email=email;
        this.role=role;
        this.password=password;
        this.phone=phone;
        this.address=address;
        this.age=age;
        this.bloodgroup=bloodgroup;
        this.gender=gender;
    }
}