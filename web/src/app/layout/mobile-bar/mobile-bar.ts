import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteStore } from '../../core/site/site.store';

/** G2 · fixed bottom bar on phone and tablet: [Devis] [Appeler]. Hidden on /devis/. */
@Component({
  selector: 'fc-mobile-bar',
  imports: [RouterLink],
  templateUrl: './mobile-bar.html',
  styleUrl: './mobile-bar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileBar {
  protected readonly site = inject(SiteStore);
  private readonly doc = inject(DOCUMENT);
  protected readonly visible = computed(() => this.site.page()?.template !== 'quote');

  constructor() {
    effect(() => this.doc.body.classList.toggle('has-mobile-bar', this.visible()));
  }
}
