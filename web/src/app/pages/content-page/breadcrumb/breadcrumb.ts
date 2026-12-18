import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { SiteStore } from '../../../core/site/site.store';
import { RouterLink } from '@angular/router';
import { Page } from '../../../core/content/content.models';
import { pageTrail } from '../../../core/seo/json-ld';

/* G3 · breadcrumb ----------------------------------------------------------- */
@Component({
  selector: 'fc-breadcrumb',
  imports: [RouterLink],
  templateUrl: './breadcrumb.html',
  styleUrl: './breadcrumb.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Breadcrumb {
  protected readonly t = inject(SiteStore).t;
  readonly page = input.required<Page>();
  protected readonly trail = computed(() => pageTrail(this.page()));
}
