import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from '../nav-bar/nav-bar';
import { CommonModule } from '@angular/common';

@Component({
  standalone:true,
  selector: 'app-root',
  imports: [RouterOutlet,NavBar,CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  
})
export class App {
  protected title = 'User_management_application';
}
