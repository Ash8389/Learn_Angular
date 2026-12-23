import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { UserResponse } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private uri = 'https://dummyjson.com/users/';

  constructor(private http: HttpClient) {}

  search(name: string): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.uri}/search?q=${name}`);
  }
}
