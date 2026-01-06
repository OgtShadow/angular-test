import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutComponent } from '../about/about.component';

@Component({
    selector: 'app-main-pg',
    standalone: true,
    imports: [CommonModule, AboutComponent],
    templateUrl: './main-pg.component.html',
    styleUrl: './main-pg.component.css'
})
export class MainPgComponent {

}