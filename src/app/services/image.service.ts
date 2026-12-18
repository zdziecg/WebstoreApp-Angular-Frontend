import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({providedIn: 'root'})
export class ImageService {
  constructor(private http: HttpClient) {}

  getImageByName(name: string) {
    return this.http.get<{picByte: string}>('/image/get/' + encodeURIComponent(name));
  }

  upload(file: File) {
    const data = new FormData();
    data.append('imageFile', file);
    return this.http.post('/image/upload', data);
  }
}
