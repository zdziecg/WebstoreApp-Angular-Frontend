import { Component } from '@angular/core';
import { ImageService } from '../../services/image.service';

@Component({
  selector: 'app-image',
  templateUrl: './image.component.html'
})
export class ImageComponent {
  preview: string;
  error = false;
  constructor(private service: ImageService) {}

  upload(file: File) {
    if (!file) { return; }
    this.error = false;
    this.service.upload(file).subscribe(() => {
      this.service.getImageByName(file.name).subscribe(image => {
        this.preview = 'data:' + file.type + ';base64,' + image.picByte;
      }, () => this.error = true);
    }, () => this.error = true);
  }
}
