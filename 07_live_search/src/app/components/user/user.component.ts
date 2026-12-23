import { Component } from '@angular/core';

import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { AsyncPipe } from '@angular/common';

import { UserService } from '../../services/user.service';
import { User, UserResponse } from '../../models/user.model';

import {
  debounceTime,
  distinctUntilChanged,
  Observable,
  startWith,
  switchMap,
  catchError,
  of,
} from 'rxjs';

@Component({
  selector: 'app-user',
  imports: [ReactiveFormsModule, AsyncPipe],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  searchControl = new FormControl('');

  userResponse$!: Observable<UserResponse>;

  constructor(private service: UserService) {}

  ngOnInit(): void {
    this.userResponse$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),

      switchMap((query) =>
        this.service.search(query ?? '').pipe(
          catchError((error) => {
            console.error(error);

            return of<UserResponse>({
              users: [],
              total: 0,
              skip: 0,
              limit: 0,
            });
          }),
        ),
      ),
    );
  }
}
