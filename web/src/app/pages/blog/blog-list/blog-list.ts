import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ContentService } from '../../../core/content/content.service';
import { Photo } from '../../../shared/photo/photo';
import { SiteStore } from '../../../core/site/site.store';

/**
 * T8 · reverse-chronological list. The index only ever contains posts whose
 * pubDate has passed at build time (scripts/sync-content.mjs).
 */
@Component({
  selector: 'fc-blog-list',
  imports: [RouterLink, Photo, DatePipe],
  templateUrl: './blog-list.html',
  styleUrl: './blog-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogList {
  protected readonly t = inject(SiteStore).t;
  protected readonly posts = toSignal(inject(ContentService).index().pipe(map((i) => i.posts)));
}
