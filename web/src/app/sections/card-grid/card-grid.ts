import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { SiteStore } from '../../core/site/site.store';
import { RouterLink } from '@angular/router';
import { CardItem } from '../../core/content/content.models';
import { Photo } from '../../shared/photo/photo';
import { RichTextComponent } from '../../shared/rich-text/rich-text';

/* Card grid: S4 services and « Voir aussi » ----------------------------------- */
@Component({
  selector: 'fc-card-grid',
  imports: [RouterLink, Photo, RichTextComponent],
  templateUrl: './card-grid.html',
  styleUrl: './card-grid.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardGrid {
  protected readonly t = inject(SiteStore).t;
  readonly cards = input.required<CardItem[]>();
  readonly min = input(260);
}
