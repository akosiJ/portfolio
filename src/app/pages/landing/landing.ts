import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TopNavigation } from '../top-navigation/top-navigation';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-landing',
  imports: [TopNavigation, ButtonModule],
  templateUrl: './landing.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Landing {}
