export class Doctor {
    doctorid ?: number;
    doctorname!: string;
    mail!: string;
    password!: string;
    phoneno!: number;
    domain!: string;
    experience!: number;
    degree!: string;
    address!: string
 
constructor(doctorname: string,mail: string,password: string,phoneno: number,domain: string,experience: number,degree:string,address: string,doctorid? : number)
{
    
    this.doctorname =  doctorname;
    this.mail =  mail;
    this.password =  password;
    this.phoneno =  phoneno;
    this.domain =  domain;
    this.experience =  experience;
    this.degree=degree;
    this.address =  address;
    if(doctorid!==null)
    {
        this.doctorid=doctorid;
    }
}
 
}


export class DoctorLogin{

    email!:string;
    password!:string;

    constructor(email:string,password:string)
    {
        this.email=email;
        this.password=password;
    }
}