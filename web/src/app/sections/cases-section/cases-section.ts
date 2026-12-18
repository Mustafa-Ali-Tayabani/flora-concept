import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CaseStudiesSection } from '../../core/content/content.models';
import { Photo } from '../../shared/photo/photo';
import { SectionHead } from '../../shared/section-head/section-head';

/*
 * S11, S13, S17, S18, S19 depend on client data (approvals, portraits, verified
 * figures). scripts/sync-content.mjs removes them while empty, so these components
 * only ever render the « present » state.
 */

@Component({
  selector: 'fc-cases-section',
  imports: [SectionHead, Photo, RouterLink],
  templateUrl: './cases-section.html',
  styleUrl: './cases-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudiesSectionComponent {
  readonly section = input.required<CaseStudiesSection>();
  readonly num = input(0);
}
