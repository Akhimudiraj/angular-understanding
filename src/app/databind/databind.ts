import { Component } from '@angular/core';

@Component({
  selector: 'app-databind',
  standalone: false,
  templateUrl: './databind.html',
  styleUrls: ['./databind.css']
,
})
export class Databind {
  company="Bright Virtusa";
  abc(){
    console.log("hi u clicked this button");
    
  }

  myname="";
  xyz(uname:string){
    console.log("hi your "+uname);
    this.myname=uname;
    
  }
  total=0;
  emi=0;
  cal(p:any,t:any,r:any){
    this.total=(p*t*r)/100;
    this.emi=this.total/t;
  }

  roi=0;
  loantype(event:any){
    console.log(event.target.value);
    if(event.target.value=='car'){this.roi=8}
    else if(event.target.value=='home'){this.roi=10}
    else if(event.target.value=='personal'){this.roi=13}
    
  }

}
