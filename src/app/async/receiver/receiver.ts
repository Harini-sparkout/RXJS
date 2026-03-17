import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AsyncMessageService } from '../../service/message-async'; 

@Component({
  selector: 'app-async-receiver',
  standalone: true,        
  imports: [CommonModule],    
  templateUrl:'./receiver.html',
  styleUrl:'./receiver.css'
})
export class AsyncReceiverComponent implements OnInit {
  message = '';

  constructor(private service: AsyncMessageService) {}

  ngOnInit() {
    // Subscribe to the AsyncSubject observable
    this.service.message$.subscribe(msg => {
      this.message = msg;
    });
  }
}