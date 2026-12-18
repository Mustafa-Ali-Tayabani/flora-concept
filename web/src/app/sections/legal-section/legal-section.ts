import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { SiteStore } from '../../core/site/site.store';
import { LegalSection } from '../../core/content/content.models';
import { RichTextComponent } from '../../shared/rich-text/rich-text';

/* S22 · legal text ---------------------------------------------------------- */
@Component({
  selector: 'fc-legal-section',
  imports: [RichTextComponent],
  templateUrl: './legal-section.html',
  styleUrl: './legal-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalSectionComponent {
  protected readonly t = inject(SiteStore).t;
  readonly section = input.required<LegalSection>();
}
