import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FiguresSection } from '../../core/content/content.models';
import { SectionHead } from '../../shared/section-head/section-head';

@Component({
  selector: 'fc-figures-section',
  imports: [SectionHead],
  templateUrl: './figures-section.html',
  styleUrl: './figures-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FiguresSectionComponent {
  readonly section = input.required<FiguresSection>();
  readonly num = input(0);
}
