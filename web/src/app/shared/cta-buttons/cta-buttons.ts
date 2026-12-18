import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteStore } from '../../core/site/site.store';
import { LeafIcon } from '../icons';

/** The two actions present on every page: quote (primary) + call (outlined). */
@Component({
  selector: 'fc-cta-buttons',
  imports: [RouterLink, LeafIcon],
  templateUrl: './cta-buttons.html',
  styleUrl: './cta-buttons.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaButtons {
  protected readonly site = inject(SiteStore);
  /** Defaults to « Recevoir mon devis gratuit » in the current language. */
  readonly label = input<string>();
  protected readonly phone = computed(() => this.site.phone());
}
