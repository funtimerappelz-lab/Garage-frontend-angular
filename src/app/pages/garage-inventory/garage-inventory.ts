import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GarageComponent } from '../../garage/garage';
import { GarageSummaryCardComponent } from '../../components/garage-summary-card/garage-summary-card';

@Component({ selector: 'app-garage-inventory', standalone: true, imports: [CommonModule, GarageSummaryCardComponent], templateUrl: './garage-inventory.html', styleUrl: './garage-inventory.css' })
export class GarageInventoryPageComponent { @Input({ required: true }) ctx!: GarageComponent; }
