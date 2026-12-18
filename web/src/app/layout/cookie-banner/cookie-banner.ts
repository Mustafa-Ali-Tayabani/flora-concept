import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsentService } from '../../core/consent/consent.service';
import { SiteStore } from '../../core/site/site.store';

/**
 * G7 · consent banner: three buttons of equal visual weight, no dark pattern.
 * Never part of the server render (consent is read in the browser), so it
 * cannot become the LCP element nor shift content.
 */
@Component({
  selector: 'fc-cookie-banner',
  imports: [RouterLink],
  templateUrl: './cookie-banner.html',
  styleUrl: './cookie-banner.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CookieBanner {
  protected readonly consent = inject(ConsentService);
  protected readonly t = inject(SiteStore).t;
  protected readonly analytics = signal(false);
  protected readonly ergonomics = signal(false);

  protected customize(): void {
    const c = this.consent.choice();
    this.analytics.set(!!c?.analytics);
    this.ergonomics.set(!!c?.ergonomics);
    this.consent.customizing.set(true);
  }
}
