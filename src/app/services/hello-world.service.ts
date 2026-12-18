import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({providedIn: 'root'})
export class HelloWordService {
  constructor(private http: HttpClient) {}

  helloWorldService() {
    return this.http.get<{content: string}>('/greeting', {params: {name: sessionStorage.getItem('id') || ''}});
  }
}
