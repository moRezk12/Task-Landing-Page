import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { TranslateServiceService } from '../../core/services/translate-service.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, TranslateModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  isMobileMenuOpen = false;

  navLinks = [
    { key: 'header.home', path: '/home' },
    { key: 'header.services', path: '/services' },
    { key: 'header.repository', path: '/repository' },
    { key: 'header.contact', path: '/contact' },
  ];

  currentLang: string = 'ar'; // اللغة الافتراضية

  constructor(
    private router: Router,
    private translateService: TranslateServiceService
  ) {
    this.currentLang = this.translateService.getCurrentLanguage() || 'ar';
  }

  toggleLanguage() {
    if (this.currentLang === 'ar') {
      this.currentLang = 'en';
    } else {
      this.currentLang = 'ar';
    }

    this.translateService.useLanguage(this.currentLang);
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }

  isActive(path: string): boolean {
    return this.router.url === path;
  }

  isRtl(): boolean {
    const currentLang = this.translateService.getCurrentLanguage();
    return currentLang === 'ar';
  }

}
