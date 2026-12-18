import { DatePipe, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Post } from '../../../core/content/content.models';
import { FxService } from '../../../core/fx/fx.service';
import { SeoService } from '../../../core/seo/seo.service';
import { rememberOrigin } from '../../../core/site/origin';
import { SiteStore } from '../../../core/site/site.store';
import { AccentTitle } from '../../../shared/accent-title/accent-title';
import { CtaButtons } from '../../../shared/cta-buttons/cta-buttons';
import { Photo } from '../../../shared/photo/photo';
import { RichTextComponent } from '../../../shared/rich-text/rich-text';
import { FinalCta } from '../../content-page/final-cta/final-cta';

/**
 * Article template (posts are delivered in a later batch). Direct answer as plain
 * text at the top, visible FAQ, author box linked to /qui-sommes-nous/.
 */
@Component({
  selector: 'fc-post-page',
  imports: [RouterLink, DatePipe, AccentTitle, CtaButtons, Photo, RichTextComponent, FinalCta],
  templateUrl: './post-page.html',
  styleUrl: './post-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostPage {
  private readonly site = inject(SiteStore);
  private readonly seo = inject(SeoService);
  private readonly fx = inject(FxService);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly post = input.required<Post>();
  protected readonly t = this.site.t;

  constructor() {
    effect(() => {
      const post = this.post();
      this.site.page.set(null);
      this.seo.forPost(post, this.site.settings());
      if (this.browser) {
        rememberOrigin({ slug: `/blog/${post.slug}/`, zone: '' });
        this.fx.scan();
      }
    });
  }
}
