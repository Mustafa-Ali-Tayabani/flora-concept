import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { AccentTitle } from '../accent-title/accent-title';

/** Numbered eyebrow (« 01 —— ») + H2 with serif accent; projected intro below. */
@Component({
  selector: 'fc-section-head',
  imports: [AccentTitle],
  host: { '[class.is-side]': 'side()' },
  templateUrl: './section-head.html',
  styleUrl: './section-head.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHead {
  readonly title = input.required<string>();
  readonly num = input<number>(0);
  readonly side = input(false);
  readonly headingId = input<string | null>(null);
  protected readonly label = computed(() => String(this.num()).padStart(2, '0'));
}
