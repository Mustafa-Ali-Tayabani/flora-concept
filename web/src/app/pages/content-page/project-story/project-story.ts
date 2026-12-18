import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../../core/content/content.models';
import { SiteStore } from '../../../core/site/site.store';
import { AccentTitle } from '../../../shared/accent-title/accent-title';
import { Photo } from '../../../shared/photo/photo';
import { RichTextComponent } from '../../../shared/rich-text/rich-text';

/**
 * « Retour de chantier »: the client's story (need, answer, result), told in
 * the client's words, with the project photos. Static: never hydrated.
 */
@Component({
  selector: 'fc-project-story',
  imports: [RouterLink, Photo, AccentTitle, RichTextComponent],
  templateUrl: './project-story.html',
  styleUrl: './project-story.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectStory {
  protected readonly t = inject(SiteStore).t;
  readonly project = input.required<Project>();
  /** Cover = hero; the next photos illustrate the story, the rest form the gallery. */
  protected readonly storyPhotos = computed(() => this.project().gallery.slice(1, 1 + this.project().story.length));
  protected readonly galleryPhotos = computed(() => this.project().gallery.slice(1 + this.project().story.length));
}
