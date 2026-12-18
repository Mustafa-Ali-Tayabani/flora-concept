import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProfilesSection } from '../../core/content/content.models';
import { LeafIcon } from '../../shared/icons';
import { Photo } from '../../shared/photo/photo';
import { RichTextComponent } from '../../shared/rich-text/rich-text';

/* S3 · Profile entries (home) ------------------------------------------------ */
@Component({
  selector: 'fc-profiles',
  imports: [RouterLink, Photo, LeafIcon, RichTextComponent],
  templateUrl: './profiles.html',
  styleUrl: './profiles.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilesSectionComponent {
  readonly section = input.required<ProfilesSection>();
}
