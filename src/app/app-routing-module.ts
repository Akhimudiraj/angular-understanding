import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Databind } from './databind/databind';
import { Demo } from './demo/demo';
import { pipe } from 'rxjs';
import { Pipe } from './pipe/pipe';
import { Fromsdemo } from './fromsdemo/fromsdemo';



const routes: Routes = [
  {
    path:'home',
    component:Home
  },
  {
    path:'dashboard',
    component:Dashboard
  },
  {
    path:'login',
    component:Login
  },
  {
    path:'Signin',
    component:Signup
  },
  {
    path:'databind',
    component:Databind
  },
  {
    path:'demo',
    component:Demo
  },
  {
    path:'pipe',
    component:Pipe
  },
  {
    path:'fromsdemo',
    component:Fromsdemo
  }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
