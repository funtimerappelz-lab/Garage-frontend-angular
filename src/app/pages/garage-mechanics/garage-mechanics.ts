import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GarageComponent } from '../../garage/garage';
@Component({ selector: 'app-garage-mechanics', standalone: true, imports: [CommonModule], templateUrl: './garage-mechanics.html', styleUrl: './garage-mechanics.css' })
export class GarageMechanicsPageComponent { @Input({ required: true }) ctx!: GarageComponent; }
