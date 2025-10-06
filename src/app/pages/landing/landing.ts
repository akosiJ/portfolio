import { Component } from '@angular/core';
import { TopNavigation } from '../top-navigation/top-navigation';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-landing',
  imports: [TopNavigation, CardModule, ButtonModule],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class Landing {}
