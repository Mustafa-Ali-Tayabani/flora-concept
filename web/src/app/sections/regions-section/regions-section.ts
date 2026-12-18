import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RegionsSection } from '../../core/content/content.models';
import { AccentTitle } from '../../shared/accent-title/accent-title';
import { LeafIcon } from '../../shared/icons';
import { Photo } from '../../shared/photo/photo';
import { SectionHead } from '../../shared/section-head/section-head';

/* S14 · region cards (home) --------------------------------------------------- */
@Component({
  selector: 'fc-regions-section',
  imports: [SectionHead, Photo, RouterLink, LeafIcon, AccentTitle],
  templateUrl: './regions-section.html',
  styleUrl: './regions-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegionsSectionComponent {
  readonly section = input.required<RegionsSection>();
  readonly num = input(0);
}
