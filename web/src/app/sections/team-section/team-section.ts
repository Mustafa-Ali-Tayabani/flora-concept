import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TeamSection } from '../../core/content/content.models';
import { Photo } from '../../shared/photo/photo';
import { SectionHead } from '../../shared/section-head/section-head';

@Component({
  selector: 'fc-team-section',
  imports: [SectionHead, Photo],
  templateUrl: './team-section.html',
  styleUrl: './team-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamSectionComponent {
  readonly section = input.required<TeamSection>();
  readonly num = input(0);
}
