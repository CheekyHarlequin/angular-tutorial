// angular-tutorial/src/app/app.ts

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InfoBox } from './info-box/info-box'; // hier
import { BookList } from './book-list/book-list'; // hier

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InfoBox, BookList], // und hier
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}