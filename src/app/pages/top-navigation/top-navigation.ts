import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ThemeService } from '../../shared/services/theme-service';

@Component({
  selector: 'app-top-navigation',
  imports: [ButtonModule],
  templateUrl: './top-navigation.html',
  styleUrl: './top-navigation.scss'
})
export class TopNavigation {
  isDarkMode: boolean = false; //prime ng defaults to light mode
  
  constructor(private themeService: ThemeService){}
  ngOnInit(){
    this.isDarkMode = this.themeService.prefersDarkMode();
  }
  toggleDarkMode() {  
    this.isDarkMode = !this.isDarkMode
    const element = document.querySelector('html');
    element?.classList.toggle('my-app-dark');
} 
}
