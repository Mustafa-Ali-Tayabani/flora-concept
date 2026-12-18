import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BentoSection } from '../../core/content/content.models';
import { LeafIcon } from '../../shared/icons';
import { RichTextComponent } from '../../shared/rich-text/rich-text';
import { SectionHead } from '../../shared/section-head/section-head';
import { Bento, BentoItem } from '../bento/bento';

/* S5 checklist / S10 arguments ------------------------------------------------ */
@Component({
  selector: 'fc-bento-section',
  imports: [SectionHead, Bento, RichTextComponent, LeafIcon],
  templateUrl: './bento-section.html',
  styleUrl: './bento-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BentoSectionComponent {
  readonly section = input.required<BentoSection>();
  readonly num = input(0);
  protected readonly items = computed<BentoItem[]>(() =>
    this.section().items.map((it) => ({ key: it._key, lead: it.lead, href: it.href, text: it.text })),
  );
  protected readonly boxedNote = computed(() => this.section()._type === 'sectionChecklist' && this.section().items.some((i) => !i.lead));
}
