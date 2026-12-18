import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LANGS, Lang, UI } from '../../core/i18n/i18n';
import { SiteStore } from '../../core/site/site.store';

/**
 * FR | EN switch. Links to the same page in the other language (hreflang
 * alternates), or to that language's home page when there is no counterpart.
 */
@Component({
  selector: 'fc-lang-switch',
  imports: [RouterLink],
  templateUrl: './lang-switch.html',
  styleUrl: './lang-switch.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LangSwitch {
  protected readonly site = inject(SiteStore);
  protected readonly links = computed(() => {
    const current = this.site.lang();
    const alternates = this.site.page()?.alternates ?? {};
    return LANGS.map((lang: Lang) => ({
      lang,
      name: UI[current].langSwitch[lang],
      current: lang === current,
      href: alternates[lang] ?? UI[lang].routes.home,
    }));
  });
}
