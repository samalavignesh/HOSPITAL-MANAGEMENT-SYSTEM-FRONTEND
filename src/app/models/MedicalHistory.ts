export class History{
    historyid?:number;
    appointmentid!:number;
    docassigned!:string;
    notes!:string;
    patientid!:number;
    prescription!:string;
    treateddate!:Date;
 
    constructor(appointmentid:number,docassigned:string,notes:string,patientid:number,prescription:string,treateddate:Date,historyid?:number){
        
        this.appointmentid=appointmentid;
        this.docassigned=docassigned;
        this.notes=notes;
        this.patientid=patientid;
        this.prescription=prescription;
        this.treateddate=treateddate;
        if(historyid!==null)
        {
            this.historyid=historyid;
        }
    }
}

 
export class FullHistory{
    historyid!:number;
    appointmentid!:number;
    docassigned!:string;
    notes!:string;
    patientid!:number;
    prescription!:string;
    treateddate!:Date;
    imagedata!:Blob;
    imagename!:string;
    imagetype!:string
}