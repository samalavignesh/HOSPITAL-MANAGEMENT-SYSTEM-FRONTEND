export class Availability {
    id?: number;
    doctorid!: number;
    date!: Date;
    timeslot!: string;
 
    constructor( doctorId: number, date: Date, timeSlot: string,id?: number) {
        
        this.doctorid = doctorId;
        this.date = date;
        this.timeslot = timeSlot;
        if(id!==null)
        {
            this.id = id;
        }
 
       
    }
 
}