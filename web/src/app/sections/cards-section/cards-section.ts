import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CardsSection } from '../../core/content/content.models';
import { RichTextComponent } from '../../shared/rich-text/rich-text';
import { SectionHead } from '../../shared/section-head/section-head';
import { CardGrid } from '../card-grid/card-grid';

@Component({
  selector: 'fc-cards-section',
  imports: [SectionHead, CardGrid, RichTextComponent],
  templateUrl: './cards-section.html',
  styleUrl: './cards-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardsSectionComponent {
  readonly section = input.required<CardsSection>();
  readonly num = input(0);
  readonly outdoor = input(false);
}
