import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { LogosSection } from '../../core/content/content.models';
import { Photo } from '../../shared/photo/photo';
import { SectionHead } from '../../shared/section-head/section-head';

@Component({
  selector: 'fc-logos-section',
  imports: [SectionHead, Photo],
  templateUrl: './logos-section.html',
  styleUrl: './logos-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogosSectionComponent {
  readonly section = input.required<LogosSection>();
  readonly num = input(0);
}
