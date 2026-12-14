import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GarageComponent } from '../../garage/garage';
@Component({ selector: 'app-garage-history', standalone: true, imports: [CommonModule], templateUrl: './garage-history.html', styleUrl: './garage-history.css' })
export class GarageHistoryPageComponent { @Input({ required: true }) ctx!: GarageComponent; }
