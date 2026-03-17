import { Injectable } from '@angular/core';
import { AsyncSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AsyncMessageService {
  private asyncSubject = new AsyncSubject<string>();
  message$ = this.asyncSubject.asObservable();

  sendMessage(msg: string) {
    this.asyncSubject.next(msg);
  }

  complete() {
    this.asyncSubject.complete(); // Only now subscribers receive last value
  }
}