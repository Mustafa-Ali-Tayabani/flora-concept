import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteStore } from '../../../core/site/site.store';
import { AccentTitle } from '../../../shared/accent-title/accent-title';
import { LeafIcon } from '../../../shared/icons';

/** G5 · final call to action, last band before the footer. */
@Component({
  selector: 'fc-final-cta',
  imports: [RouterLink, LeafIcon, AccentTitle],
  templateUrl: './final-cta.html',
  styleUrl: './final-cta.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinalCta {
  protected readonly site = inject(SiteStore);
  readonly line = input.required<string>();
  protected readonly phone = computed(() => this.site.phone());
}
