import { Component } from '@angular/core';
import { MessageService } from '../../service/message'; 
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-replay-sender',
  imports:[FormsModule],
  templateUrl:'./sender.html',
  styleUrl:'./sender.css'
})
export class ReplaySenderComponent {
  msg = '';
  constructor(private service: MessageService) {}
  send() {
    this.service.sendMessage(this.msg);
    this.msg = '';
  }
}