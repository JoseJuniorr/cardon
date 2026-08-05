import { Component } from '@angular/core';
import { CardonCard } from '@cardon/angular';
import { CardBuilder } from '@cardon/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CardonCard],
  templateUrl: './app.example.html',
  styles: [
    `
      :host {
        display: block;
        max-width: 40rem;
        margin: 2rem auto;
        padding: 0 1rem;
      }
    `,
  ],
})
export class AppExample {
  readonly config = new CardBuilder()
    .setLayout('image-top')
    .setVariant('outlined')
    .setMaxWidth('320px')
    .setImageHeight('200px')
    .enableClick()
    .enableHover()
    .build();

  onClick(): void {
    console.log('card clicked');
  }
}
