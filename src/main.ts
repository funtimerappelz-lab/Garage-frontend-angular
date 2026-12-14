import { bootstrapApplication } from '@angular/platform-browser';
import { GarageComponent } from './app/garage/garage';

bootstrapApplication(GarageComponent).catch((error: unknown) => console.error(error));
