import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TextSection } from '../../core/content/content.models';
import { Photo } from '../../shared/photo/photo';
import { RichTextComponent } from '../../shared/rich-text/rich-text';
import { SectionHead } from '../../shared/section-head/section-head';

/* S21 · text ------------------------------------------------------------------ */
@Component({
  selector: 'fc-text-section',
  imports: [SectionHead, Photo, RichTextComponent],
  templateUrl: './text-section.html',
  styleUrl: './text-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextSectionComponent {
  readonly section = input.required<TextSection>();
  readonly num = input(0);
  /** Alternates photo side along the page, as in the design. */
  protected readonly flip = computed(() => this.num() % 2 === 1);
}
