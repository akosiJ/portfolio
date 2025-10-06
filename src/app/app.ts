import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./pages/home/home";
import { Landing } from "./pages/landing/landing";
import { ThemeService } from './shared/services/theme-service';

@Component({
  selector: 'app-root',
  imports: [Home, Landing],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'portfolio';
  constructor(private themeService: ThemeService){}
  ngOnInit(): void {
    // Example: Check and apply the user's preferred color scheme
    const prefersDark = this.themeService.prefersDarkMode();
    const element = document.querySelector('html');
    if (prefersDark) {
      element?.classList.add('my-app-dark');
    } else {
      element?.classList.remove('my-app-dark');
    }
  }
}
