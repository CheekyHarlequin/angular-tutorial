// angular-tutorial/src/app/book-data.ts
import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface Book {
  title: string;
  subtitle: string;
}


@Injectable({
  providedIn: "root",
})
export class BookData {
  constructor(private http: HttpClient) {}

  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>("http://localhost:4730/books");
  }
}