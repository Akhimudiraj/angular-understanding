import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Databind } from './databind/databind';
import { FormsModule } from '@angular/forms';
import { Demo } from './demo/demo';
import { Pipe } from './pipe/pipe';
import { SqrPipe } from './sqr-pipe';
import { CubePipe } from './cube-pipe';
import { Fromsdemo } from './fromsdemo/fromsdemo';
import { Templatedrivenform } from './templatedrivenform/templatedrivenform';
import { Reactivedrivenform } from './reactivedrivenform/reactivedrivenform';

@NgModule({
  declarations: [
    App,
    Home,
    Dashboard,
    Login,
    Signup,
    Databind,
    Demo,
    Pipe,
    SqrPipe,
    CubePipe,
    Fromsdemo,
    Templatedrivenform,
    Reactivedrivenform
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
