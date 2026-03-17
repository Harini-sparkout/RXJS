import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReplaySenderComponent } from './replay/sender/sender';

import { ReplayReceiverComponent } from './replay/receiver/receiver';
import { AsyncSenderComponent } from './async/sender/sender';
import { AsyncReceiverComponent } from './async/receiver/receiver';

@Component({
  selector: 'app-root',
  imports: [ReplaySenderComponent,ReplayReceiverComponent,AsyncSenderComponent,AsyncReceiverComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('RXJS');
}
