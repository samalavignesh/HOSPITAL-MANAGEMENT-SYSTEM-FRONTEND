export class Appointment{

    appointmentid?:number;
    patientid!:number;
    doctorid!:number;
    note!:string;
    status!:string;
    appointmentdate!:Date;
    timeslot!:number;
    doctorname!:string;
    patientname!:string;

    constructor(patientid:number,patientname:string,doctorid:number,doctorname:string,note:string,status:string,appointmentdate:Date,timeslot:number,appointmentid?:number)
    {
        
        this.patientid=patientid;
        this.patientname=patientname;
        this.doctorid=doctorid;
        this.doctorname=doctorname;
        this.note=note;
        this.status=status;
        this.appointmentdate=appointmentdate;
        this.timeslot=timeslot;
        if(appointmentid!=null)
        {
            this.appointmentid=appointmentid;
        }
    }
}

