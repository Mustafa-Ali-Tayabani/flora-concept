import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { SiteStore } from '../../../core/site/site.store';
import { Page } from '../../../core/content/content.models';
import { AccentTitle } from '../../../shared/accent-title/accent-title';
import { CtaButtons } from '../../../shared/cta-buttons/cta-buttons';
import { BranchArt } from '../../../shared/icons';
import { Photo } from '../../../shared/photo/photo';
import { plainText } from '../../../shared/rich-text/portable-text';
import { RichTextComponent } from '../../../shared/rich-text/rich-text';
import { Breadcrumb } from '../breadcrumb/breadcrumb';

/**
 * Splits the direct answer into the design's « quote + two columns » layout.
 * Characters are untouched: the text is only cut at « : » or a sentence end.
 */
export function splitAnswer(all: string): { quote: string; columns: string[] } {
  let quote = '';
  let rest = all;
  // French « mot : suite », English "word: rest".
  const colon = /\s?:\s/.exec(all);
  const ci = colon?.index ?? -1;
  if (colon && ci > 30 && ci < 150) {
    quote = all.slice(0, ci + colon[0].trimEnd().length);
    rest = all.slice(ci + colon[0].length);
  } else {
    const fs = all.match(/^.{30,170}?[.!?](?=\s)/);
    if (fs) {
      quote = fs[0];
      rest = all.slice(fs[0].length).trim();
    }
  }
  const sents = rest.split(/(?<=[.!?])\s+(?=[A-ZÀ-ÝÉ])/);
  let acc = 0;
  let half = 0;
  for (let k = 0; k < sents.length; k++) {
    acc += sents[k].length;
    if (acc >= rest.length / 2) {
      half = k + 1;
      break;
    }
  }
  const columns = sents.length > 1 ? [sents.slice(0, half).join(' '), sents.slice(half).join(' ')].filter(Boolean) : [rest];
  return { quote, columns };
}

/* S1 · page hero: banner + direct answer ------------------------------------ */
@Component({
  selector: 'fc-page-hero',
  imports: [Photo, Breadcrumb, AccentTitle, CtaButtons, BranchArt, RichTextComponent],
  templateUrl: './page-hero.html',
  styleUrl: './page-hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHero {
  protected readonly t = inject(SiteStore).t;
  readonly page = input.required<Page>();
  protected readonly withButtons = computed(() => !['quote', 'legal', 'blog'].includes(this.page().template));
  /** FAQ and quote pages show their intro as plain paragraphs. */
  protected readonly plain = computed(() => ['faq', 'quote'].includes(this.page().template));
  protected readonly split = computed(() => {
    const a = this.page().answer;
    const simple = a.every((b) => !b.listItem && b.markDefs.length === 0 && b.children.every((c) => c._type === 'span' && !c.marks.length));
    return simple && a.length ? splitAnswer(plainText(a)) : null;
  });
}
