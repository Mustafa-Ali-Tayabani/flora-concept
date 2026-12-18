import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ImageRef, RichText } from '../../core/content/content.models';
import { LeafIcon } from '../../shared/icons';
import { Photo } from '../../shared/photo/photo';
import { RichTextComponent } from '../../shared/rich-text/rich-text';

export interface BentoItem {
  key: string;
  lead?: string;
  href?: string;
  text?: RichText;
}

/**
 * Numbered card grid with one photo cell (S5 checklist, S10 arguments, S8/S9 groups).
 * The column count and tall-photo choice follow the design's packing rule so the
 * grid never leaves a hole.
 */
export function bentoLayout(n: number, withImage: boolean): { cols: number; tall: boolean; odd: boolean } {
  if (!withImage) return { cols: [4, 3, 2].find((c) => n % c === 0) ?? 3, tall: false, odd: n % 2 === 1 };
  const options: { c: number; tall: boolean; cc: number }[] = [];
  for (const c of [4, 3, 2]) {
    for (const tall of [true, false]) {
      const cc = n + (tall ? 2 : 1);
      if (cc % c === 0 && (!tall || cc / c >= 2) && cc / c <= 4) options.push({ c, tall, cc });
    }
  }
  const pick = options[0] ?? { c: Math.min(4, n + 1), tall: false, cc: n + 1 };
  return { cols: pick.c, tall: pick.tall, odd: pick.cc % 2 === 1 };
}

@Component({
  selector: 'fc-bento',
  imports: [LeafIcon, Photo, RichTextComponent, RouterLink],
  templateUrl: './bento.html',
  styleUrl: './bento.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Bento {
  readonly items = input.required<BentoItem[]>();
  readonly image = input<ImageRef | undefined>();
  protected readonly layout = computed(() => bentoLayout(this.items().length, !!this.image()));
}
