import { Component, inject } from '@angular/core';
import { SectionSearch } from "../../shared/components/section-search/section-search";
import { SectionCards } from "../../shared/components/section-cards/section-cards";
import { MatIcon } from "@angular/material/icon";
import { Dashboard } from "../admin/dashboard/dashboard";
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-home',
  imports: [SectionSearch, SectionCards, MatIcon, Dashboard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  public authService = inject(AuthService);

  logout() {
    this.authService.logout()
  }
}
