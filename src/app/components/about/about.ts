import { Component } from '@angular/core';
import { AboutDescription } from '../about-description/about-description';
import { AboutServices } from '../about-services/about-services';

@Component({
  imports: [AboutDescription, AboutServices],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {}
