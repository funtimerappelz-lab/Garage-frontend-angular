import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GarageComponent } from '../../garage/garage';

@Component({ selector: 'app-garage-sidebar', standalone: true, imports: [CommonModule], templateUrl: './garage-sidebar.html', styleUrl: './garage-sidebar.css' })
export class GarageSidebarComponent { @Input({ required: true }) ctx!: GarageComponent; }
