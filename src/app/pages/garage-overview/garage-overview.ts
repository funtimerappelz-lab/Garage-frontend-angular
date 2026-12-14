import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GarageComponent } from '../../garage/garage';
@Component({ selector: 'app-garage-overview', standalone: true, imports: [CommonModule], templateUrl: './garage-overview.html', styleUrl: './garage-overview.css' })
export class GarageOverviewPageComponent { @Input({ required: true }) ctx!: GarageComponent; }
