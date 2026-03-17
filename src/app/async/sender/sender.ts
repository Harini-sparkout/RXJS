import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AsyncMessageService } from '../../service/message-async'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-async-sender',
  standalone: true,        
  imports: [CommonModule, FormsModule],
 templateUrl:'./sender.html',
 styleUrl:'./sender.css'
})
export class AsyncSenderComponent {
  msg = '';

  constructor(private service: AsyncMessageService) {}

  // Send message to AsyncSubject
  send() {
    this.service.sendMessage(this.msg);
    this.msg = '';
  }

  // Complete the AsyncSubject so subscribers receive the last value
  complete() {
    this.service.complete();
  }
}