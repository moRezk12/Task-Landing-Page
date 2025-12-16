import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Ilibrary } from '../../../../core/interface/libraries.interface';
import { LibrariesService } from '../../../../core/services/libraries.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-endowment-libraries-home-landing-page',
  imports: [TranslateModule, CommonModule],
  templateUrl: './endowment-libraries-home-landing-page.component.html',
  styleUrl: './endowment-libraries-home-landing-page.component.css',
})
export class EndowmentLibrariesHomeLandingPageComponent implements OnInit {
  libraries: Ilibrary[] = [];

  constructor(
    readonly translate: TranslateService,
    readonly libraryservice: LibrariesService,
    readonly toaster: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadLibraries();
  }

  loadLibraries(): void {
    this.libraryservice.getLibraries().subscribe({
      next: (data: Ilibrary[]) => {
        this.libraries = data.slice(0, 3);
      },
      error: (error : any) => {
        this.toaster.error('Error in fetching libraries data');
      },
    });
  }

  isRtl(): boolean {
    const currentLang = this.translate.currentLang;
    return currentLang === 'ar';
  }
}
