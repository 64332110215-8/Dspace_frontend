import { Component } from '@angular/core';

import { HomeNewsComponent as BaseComponent } from '../../../../../app/home-page/home-news/home-news.component';
import { BannerComponent } from "../../banner/banner.component";
import { SearchFormComponent } from "../../../../../app/shared/search-form/search-form.component";
import { ThemedSearchFormComponent } from '../../../../../app/shared/search-form/themed-search-form.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ds-themed-home-news',
  styleUrls: ['./home-news.component.scss'],
  templateUrl: './home-news.component.html',
  standalone: true,
  imports: [BannerComponent, SearchFormComponent,ThemedSearchFormComponent,TranslateModule],
})

/**
 * Component to render the news section on the home page
 */
export class HomeNewsComponent extends BaseComponent {}