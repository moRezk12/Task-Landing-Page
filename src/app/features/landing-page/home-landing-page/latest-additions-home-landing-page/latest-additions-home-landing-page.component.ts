import { Component, OnDestroy, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Subject, takeUntil } from 'rxjs';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { Ilibrary } from '../../../../core/interface/libraries.interface';
import { LibrariesService } from '../../../../core/services/libraries.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-latest-additions-home-landing-page',
  imports: [TranslateModule, CommonModule],
  templateUrl: './latest-additions-home-landing-page.component.html',
  styleUrl: './latest-additions-home-landing-page.component.css',
})
export class LatestAdditionsHomeLandingPageComponent implements OnInit {
  libraries: Ilibrary[] = [];

  constructor(
    readonly translate: TranslateService,
    readonly libraryservice: LibrariesService,
    readonly toaster: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadLatestAdditions();
  }

  loadLatestAdditions() {
    this.libraryservice.getLibraries().subscribe({
      next: (data: Ilibrary[]) => {
        this.libraries = data.slice(0, 3);
      },
      error: (error: any) => {
        this.toaster.error('Error in fetching libraries data');
      },
    });
  }

  // loadLatestAdditions() {
  //   this.translate.get('latestAdditions.items').subscribe((res: any[]) => {
  //     this.latestAdditions = res;
  //   });
  // }

  isRtl(): boolean {
    const currentLang = this.translate.currentLang;
    return currentLang === 'ar';
  }
}
