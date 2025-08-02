import { Component, OnInit } from '@angular/core';
import { UsersService, User } from '../app/services/users.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../app/services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  selector: 'app-users-list',
  templateUrl: './users-list.html',
})
export class UsersListComponent implements OnInit {
  users: User[] = [];
  error = '';
  currentUser: User | null = null;

  // Modal control and edited user copy
  isEditModalVisible = false;
  editedUser: User | null = null;

  constructor(private usersService: UsersService, private authService: AuthService) {}

  ngOnInit() {
    this.loadUsers();
    this.currentUser = this.authService.getCurrentUser();
  }

  loadUsers() {
    this.usersService.getAll().subscribe({
      next: (users) => this.users = users,
      error: () => this.error = 'Could not load users',
    });
  }

  // Only allow editing own profile
  canEdit(user: User): boolean {
    return this.currentUser?.id === user.id;
  }

  openEditModal(user: User) {
    if (!this.canEdit(user)) {
      alert('You can only edit your own profile!');
      return;
    }
    this.editedUser = { ...user }; // clone for editing
    this.isEditModalVisible = true;
  }

  closeEditModal() {
    this.isEditModalVisible = false;
    this.editedUser = null;
  }

  saveUser() {
    if (!this.editedUser) return;

    const dto = {
      firstName: this.editedUser.firstName,
      lastName: this.editedUser.lastName,
      email: this.editedUser.email,
      phoneNumber: this.editedUser.phoneNumber,
    };

    this.usersService.updateUser(this.editedUser.id, dto).subscribe({
      next: () => {
        this.closeEditModal();
        this.loadUsers();
      },
      error: () => this.error = 'Failed to update user',
    });
  }

  blockUser(user: User) {
    this.usersService.blockUser(user.id).subscribe(() => this.loadUsers());
  }

  unblockUser(user: User) {
    this.usersService.unblockUser(user.id).subscribe(() => this.loadUsers());
  }

  promoteUser(user: User) {
    this.usersService.promoteUser(user.id).subscribe(() => this.loadUsers());
  }

  demoteUser(user: User) {
    this.usersService.demoteUser(user.id).subscribe(() => this.loadUsers());
  }

  deleteUser(user: User) {
    if (confirm(`Delete user ${user.username}?`)) {
      this.usersService.deleteUser(user.id).subscribe(() => this.loadUsers());
    }
  }

 
}
