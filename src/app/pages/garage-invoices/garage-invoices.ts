import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { GarageComponent } from '../../garage/garage';
import { GarageSummaryCardComponent } from '../../components/garage-summary-card/garage-summary-card';

@Component({ selector: 'app-garage-invoices', standalone: true, imports: [CommonModule, GarageSummaryCardComponent], templateUrl: './garage-invoices.html', styleUrl: './garage-invoices.css' })
export class GarageInvoicesPageComponent { @Input({ required: true }) ctx!: GarageComponent; }
