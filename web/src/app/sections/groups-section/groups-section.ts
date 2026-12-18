import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { GroupsSection } from '../../core/content/content.models';
import { RichTextComponent } from '../../shared/rich-text/rich-text';
import { SectionHead } from '../../shared/section-head/section-head';
import { Bento, BentoItem } from '../bento/bento';

/* S8 / S9 · H3 sub-blocks ----------------------------------------------------- */
@Component({
  selector: 'fc-groups-section',
  imports: [SectionHead, Bento, RichTextComponent],
  templateUrl: './groups-section.html',
  styleUrl: './groups-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GroupsSectionComponent {
  readonly section = input.required<GroupsSection>();
  readonly num = input(0);
  protected readonly items = computed<BentoItem[]>(() => this.section().groups.map((g) => ({ key: g._key, lead: g.title, text: g.body })));
}
