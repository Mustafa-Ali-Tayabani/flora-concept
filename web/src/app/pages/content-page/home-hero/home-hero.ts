import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { SiteStore } from '../../../core/site/site.store';
import { Page } from '../../../core/content/content.models';
import { AccentTitle } from '../../../shared/accent-title/accent-title';
import { CtaButtons } from '../../../shared/cta-buttons/cta-buttons';
import { Photo } from '../../../shared/photo/photo';
import { RichTextComponent } from '../../../shared/rich-text/rich-text';

/* S2 · home hero ------------------------------------------------------------- */
@Component({
  selector: 'fc-home-hero',
  imports: [Photo, AccentTitle, CtaButtons, RichTextComponent],
  templateUrl: './home-hero.html',
  styleUrl: './home-hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeHero {
  protected readonly t = inject(SiteStore).t;
  readonly page = input.required<Page>();
}
