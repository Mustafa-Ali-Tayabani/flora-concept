import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { SiteStore } from '../../core/site/site.store';
import { RouterLink } from '@angular/router';
import { FaqSection } from '../../core/content/content.models';
import { AccentTitle } from '../../shared/accent-title/accent-title';
import { BranchArt, LeafIcon } from '../../shared/icons';
import { RichTextComponent } from '../../shared/rich-text/rich-text';
import { SectionHead } from '../../shared/section-head/section-head';

/**
 * S12 · FAQ. Answers are in the served HTML and rendered open: the brief requires
 * them to be readable without interaction (they are what search engines and AI
 * assistants quote). Visitors can still fold them.
 */
@Component({
  selector: 'fc-faq-section',
  imports: [SectionHead, RichTextComponent, LeafIcon, BranchArt, RouterLink, AccentTitle, NgTemplateOutlet],
  templateUrl: './faq-section.html',
  styleUrl: './faq-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqSectionComponent {
  protected readonly t = inject(SiteStore).t;
  readonly section = input.required<FaqSection>();
  readonly num = input(0);
  /** FAQ page layout (big number, no side promo card). */
  readonly standalone = input(false);
}
