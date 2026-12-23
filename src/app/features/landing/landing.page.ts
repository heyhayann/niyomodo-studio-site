import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { LucideMoon, LucideSun } from '@lucide/angular';
import { KButtonDirective } from 'kobo-ui';
import { ThemeService } from '../../core/services/theme.service';
import {
  NmAnchor,
  NmBrandMark,
  NmFooterBar,
  NmHeaderBar,
  NmIcon,
  NmMainCanvas,
  NmRow,
  NmShellFrame,
  NmText,
} from '../../shared';
import { NmFeatureGovernanceSection } from './feature-governance-section.component';
import { NmFeatureOrchestrationSection } from './feature-orchestration-section.component';
import { NmFeatureWorkspaceSection } from './feature-workspace-section.component';
import { NmHeroSection } from './hero-section.component';

@Component({
  selector: 'nm-landing-page',
  standalone: true,
  imports: [
    KButtonDirective,
    NmShellFrame,
    NmHeaderBar,
    NmMainCanvas,
    NmFooterBar,
    NmBrandMark,
    NmAnchor,
    NmRow,
    NmText,
    NmIcon,
    NmHeroSection,
    NmFeatureWorkspaceSection,
    NmFeatureOrchestrationSection,
    NmFeatureGovernanceSection,
  ],
  template: `
    <nm-shell-frame>
      <nm-header-bar>
        <nm-brand-mark [showSubtitle]="true" />

        <nm-row gap="lg">
          <nm-row gap="md" class="hidden sm:flex">
            <nm-anchor href="#feature-1">Workspace</nm-anchor>
            <nm-anchor href="#feature-2">Orchestration</nm-anchor>
            <nm-anchor href="#feature-3">Governance</nm-anchor>
          </nm-row>

          <nm-row gap="xs">
            <button
              k-button
              variant="ghost"
              size="icon-sm"
              (click)="theme.toggleDarkMode()"
              [attr.aria-label]="theme.isDark() ? 'Switch to light mode' : 'Switch to dark mode'"
            >
              <nm-icon [icon]="theme.isDark() ? SunIcon : MoonIcon" [size]="16" />
            </button>

            <a k-button variant="default" size="sm" href="#feature-1">
              Get Started
            </a>
          </nm-row>
        </nm-row>
      </nm-header-bar>

      <nm-main-canvas>
        <nm-hero-section />
        <nm-feature-workspace-section />
        <nm-feature-orchestration-section />
        <nm-feature-governance-section />
      </nm-main-canvas>

      <nm-footer-bar>
        <nm-brand-mark [showSubtitle]="true" size="sm" />
        <nm-text tone="muted" size="xs" [mono]="true">
          Niyomodo by heyhayann · Build in a new mode.
        </nm-text>
      </nm-footer-bar>
    </nm-shell-frame>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class LandingPage {
  protected readonly theme = inject(ThemeService);
  protected readonly SunIcon = LucideSun;
  protected readonly MoonIcon = LucideMoon;
}
