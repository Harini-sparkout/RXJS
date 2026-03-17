import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageService } from '../../service/message';

@Component({
  selector: 'app-replay-receiver',
  standalone: true,       
  imports: [CommonModule],   
   templateUrl: './receiver.html' ,
   styleUrl:'./receiver.css'
  
})
export class ReplayReceiverComponent implements OnInit {
  message = '';

  constructor(private service: MessageService) {}

  ngOnInit() {
   
    this.service.message$.subscribe(msg => {
      this.message = msg;
    });
  }
}