import { Component } from '@angular/core';

@Component({
  selector: 'app-demo',
  standalone: false,
  templateUrl: './demo.html',
  styleUrl: './demo.css',
})
export class Demo {

  abc=false;
  emp=["micky","yoy0","robert","tyson"];

  // xyz(){
  //   for(let i=0;i<this.emp.length;i++){
  //     console.log(this.emp[i]);
      
  //   }
  // }

  fruits=["Apple","banana","grapes"];
  addFruit(fru:any){
    console.log(fru);
    this.fruits.push(fru);
    
  }
  color:string="";
}


