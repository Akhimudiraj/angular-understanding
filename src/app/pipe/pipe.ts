import { Component } from '@angular/core';

@Component({
  selector: 'app-pipe',
  standalone: false,
  templateUrl: './pipe.html',
  styleUrl: './pipe.css',
})
export class Pipe {

  job="apple";
  amount=123456;

  d= new Date();

  obj={
    name:"robert",
  id:123,
  salary:50000
  };

}
