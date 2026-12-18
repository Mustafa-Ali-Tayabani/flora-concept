import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, TransferState, afterNextRender, computed, inject, makeStateKey, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteStore } from '../../../core/site/site.store';

const KEY = 'fc_season_closed';

/** Build-time month, so the first client render matches the prerendered HTML. */
const MONTH = makeStateKey<number>('fc-season-month');

export function inSeason(month: number, from: number, to: number): boolean {
  return from <= to ? month >= from && month <= to : month >= from || month <= to;
}

/**
 * S20 · seasonal banner on the home page (October to December by default).
 * Prerendered when the build runs in season; the scheduled Monday/Thursday
 * rebuild switches it on and off. The browser re-checks the month and the
 * visitor's dismissal.
 */
@Component({
  selector: 'fc-seasonal-banner',
  imports: [RouterLink],
  templateUrl: './seasonal-banner.html',
  styleUrl: './seasonal-banner.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SeasonalBanner {
  protected readonly site = inject(SiteStore);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  protected readonly cfg = computed(() => this.site.settings().seasonal);
  private readonly state = inject(TransferState);
  private readonly month = signal(this.state.get(MONTH, new Date().getMonth() + 1));
  private readonly closed = signal(false);
  protected readonly visible = computed(() => {
    const c = this.cfg();
    return c.enabled && !this.closed() && inSeason(this.month(), c.fromMonth, c.toMonth);
  });

  constructor() {
    if (!this.browser) this.state.set(MONTH, this.month());
    afterNextRender(() => {
      this.month.set(new Date().getMonth() + 1);
      try {
        this.closed.set(sessionStorage.getItem(KEY) === '1');
      } catch {
        /* ignore */
      }
    });
  }

  protected close(): void {
    this.closed.set(true);
    if (!this.browser) return;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
  }
}
