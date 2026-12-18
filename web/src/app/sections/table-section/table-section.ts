import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TableSection } from '../../core/content/content.models';
import { LeafIcon } from '../../shared/icons';
import { Photo } from '../../shared/photo/photo';
import { RichTextComponent } from '../../shared/rich-text/rich-text';
import { SectionHead } from '../../shared/section-head/section-head';

/* S6 · comparison table (stacked cards on phones, never horizontal scroll) ------ */
@Component({
  selector: 'fc-table-section',
  imports: [SectionHead, Photo, RichTextComponent, LeafIcon],
  templateUrl: './table-section.html',
  styleUrl: './table-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableSectionComponent {
  readonly section = input.required<TableSection>();
  readonly num = input(0);
}
