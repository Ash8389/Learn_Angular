import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-profile',
  imports: [FormsModule],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css',
})
export class UserProfileComponent {
  username: string = 'Ashish';
  count: number = 0;
  isActive: boolean = false;

  increment() {
    this.count++;
  }

  toggleHide() {
    this.isActive = !this.isActive;
  }

  setZero() {
    this.count = 0;
  }
}
