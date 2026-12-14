import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GarageComponent } from '../../garage/garage';
@Component({ selector: 'app-garage-customers', standalone: true, imports: [CommonModule], templateUrl: './garage-customers.html', styleUrl: './garage-customers.css' })
export class GarageCustomersPageComponent { @Input({ required: true }) ctx!: GarageComponent; }
