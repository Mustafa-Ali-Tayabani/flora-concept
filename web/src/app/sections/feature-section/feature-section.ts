import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FeatureSection } from '../../core/content/content.models';
import { Photo } from '../../shared/photo/photo';
import { RichTextComponent } from '../../shared/rich-text/rich-text';
import { SectionHead } from '../../shared/section-head/section-head';

/* S10 · single-paragraph commitment (photo + pills) ------------------------------ */
@Component({
  selector: 'fc-feature-section',
  imports: [SectionHead, Photo, RichTextComponent],
  templateUrl: './feature-section.html',
  styleUrl: './feature-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureSectionComponent {
  readonly section = input.required<FeatureSection>();
  readonly num = input(0);
}
