import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-hello-world',
    standalone: true,
    imports: [CommonModule],
    styleUrls: ['./hello-world.component.css'],
    template: `<p>Hello {{ name }}!</p>
    <button (click)="name = 'Im testing variables rn'">Reset</button>
    <input #box (input)="name = box.value">
    <button (click)="box.focus()">Focus</button>
    <br/><br/>
    <div class="toolbar">
        <input #box2 type="text" placeholder="Type something" (input)="current = box2.value" />
        <button (click)="read(box2.value)">Test?</button>
        <button (click)="box2.focus()">Focus input</button>
        <span style="margin-left:8px;color:#666">length={{ box2.value.length || 0 }}</span>
    </div>
    <p>Current: {{ current || '(empty)' }}</p>
  `
})
export class HelloWorldComponent {
name = 'World';
current = '';
read(val: string) { this.current = 'to jest test funkcji'; }
}
