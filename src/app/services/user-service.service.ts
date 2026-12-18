import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../model/user';

@Injectable({providedIn: 'root'})
export class UserServiceService {
  constructor(private http: HttpClient) {}

  checkUserNamed(username: string) {
    return this.http.get<boolean>('/checkUserName', {params: {username}});
  }

  registerUser(user: User) { return this.http.post('/registeruser', user); }
}
