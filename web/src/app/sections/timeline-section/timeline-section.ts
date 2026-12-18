import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TimelineSection } from '../../core/content/content.models';
import { SectionHead } from '../../shared/section-head/section-head';

@Component({
  selector: 'fc-timeline-section',
  imports: [SectionHead],
  templateUrl: './timeline-section.html',
  styleUrl: './timeline-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimelineSectionComponent {
  readonly section = input.required<TimelineSection>();
  readonly num = input(0);
}
