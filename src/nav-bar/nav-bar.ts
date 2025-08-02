import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { LoginComponent } from '../login/login';
import { RegisterComponent } from '../register/register';
import { AuthService } from '../app/services/auth.service';
import { User, UsersService } from '../app/services/users.service';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule,LoginComponent,RegisterComponent],
  templateUrl: './nav-bar.html',
  styleUrls: ['./nav-bar.css']
})
export class NavBar implements OnInit,OnDestroy{

 users: User[] = [];
 private sub: Subscription | null=null;
currentuser: any=null;
error:string='';
constructor(private authService: AuthService, private usersService: UsersService){}
  ngOnDestroy(): void {
    throw new Error('Method not implemented.');
  }
ngOnInit(){
 
  this.sub = this.authService.currentUser$.subscribe((userInfo) => {
      if (userInfo?.id) {
        // Fetch full user details (like username)
        this.usersService.getById(userInfo.id).subscribe({
          next: (user) => (this.currentuser = user),
          error: () => (this.currentuser = null),
        });
      } else {
        this.currentuser = null;
      }
    });
  }
 logout() {
    this.authService.logout();
 
  }

 

closeModals(){
  
    document.body.style.overflow = 'auto'; // when modal closes

}
 
}
