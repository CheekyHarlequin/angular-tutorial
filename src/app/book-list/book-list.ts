import { Component } from '@angular/core';
import { BookData } from '../book-data';
import { Observable } from 'rxjs'; // neuer import
import { AsyncPipe } from '@angular/common'; // neuer import

@Component({
  selector: 'app-book-list',
  imports: [AsyncPipe], // auch hier den neuen import
  templateUrl: './book-list.html',
  styleUrl: './book-list.scss'
})
export class BookList {
  books$: Observable<any>;
  constructor(private bookData: BookData) {
    this.books$ = this.bookData.getBooks();
  }
}