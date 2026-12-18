import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Lime scrolling band under the home hero (decorative: words repeat, hidden from AT). */
@Component({
  selector: 'fc-marquee',
  templateUrl: './marquee.html',
  styleUrl: './marquee.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Marquee {
  readonly words = input.required<string[]>();
  /** Two copies so the -50% translation loops seamlessly. */
  protected readonly loop = computed(() => [...this.words(), ...this.words()]);
}
