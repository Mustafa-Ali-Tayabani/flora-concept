import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { StepsSection } from '../../core/content/content.models';
import { Photo } from '../../shared/photo/photo';
import { RichTextComponent } from '../../shared/rich-text/rich-text';
import { SectionHead } from '../../shared/section-head/section-head';

/* S7 · steps ----------------------------------------------------------------- */
@Component({
  selector: 'fc-steps-section',
  imports: [SectionHead, Photo, RichTextComponent],
  templateUrl: './steps-section.html',
  styleUrl: './steps-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepsSectionComponent {
  readonly section = input.required<StepsSection>();
  readonly num = input(0);
}
