import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GarageComponent } from '../../garage/garage';
@Component({ selector: 'app-garage-orders', standalone: true, imports: [CommonModule], templateUrl: './garage-orders.html', styleUrl: './garage-orders.css' })
export class GarageOrdersPageComponent { @Input({ required: true }) ctx!: GarageComponent; }
