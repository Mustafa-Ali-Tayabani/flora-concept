import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RichText } from '../../core/content/content.models';
import { SiteStore } from '../../core/site/site.store';
import { InlineRun, toNodes } from './portable-text';

/**
 * Renders Portable Text as semantic HTML (p, h3, ul/ol, strong, em, a).
 * Text is always interpolated, never bound as HTML: content cannot inject markup.
 */
@Component({
  selector: 'fc-rich-text',
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './rich-text.html',
  styleUrl: './rich-text.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RichTextComponent {
  private readonly site = inject(SiteStore);
  readonly value = input<RichText | undefined | null>();
  /** Zone shown by the `{{zone}}` variable (quote confirmation). */
  readonly zone = input<string>('');
  readonly pClass = input<string>('');
  /** Renders paragraphs as phrasing content (inside headings, table cells, spans). */
  readonly inline = input(false);
  protected readonly nodes = computed(() => toNodes(this.value()));
  protected readonly zoneLabel = computed(() => this.site.zoneLabel((this.zone() || '') as never));
  protected external(r: InlineRun): boolean {
    return !!r.href?.startsWith('https:');
  }
}
