import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import {
  LucideArrowRight,
  LucideCpu,
  LucideDatabase,
  LucideGitBranch,
  LucideLayers,
  LucideShieldCheck,
} from '@lucide/angular';
import { KButtonDirective, KH2Directive } from 'kobo-ui';
import { StudioActionsService } from '../../core/services/studio-actions.service';
import {
  NmBand,
  NmContainer,
  NmIcon,
  NmIconCluster,
  NmRow,
  NmStack,
  NmText,
} from '../../shared';

@Component({
  selector: 'nm-feature-governance-section',
  standalone: true,
  imports: [
    KButtonDirective,
    KH2Directive,
    NmBand,
    NmContainer,
    NmStack,
    NmRow,
    NmText,
    NmIcon,
    NmIconCluster,
  ],
  template: `
    <nm-band sectionId="feature-3" [bordered]="true" spacing="hero">
      <nm-container>
        <nm-stack gap="lg" class="mx-auto max-w-2xl items-center text-center">
          <nm-icon-cluster [icons]="clusterIcons" />

          <h2 k-h2 class="border-b-0 pb-0 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Give every agent the same rules.
          </h2>

          <nm-row justify="center" gap="sm" [wrap]="true">
            <button k-button variant="default" size="lg" (click)="copyCloneCommand()">
              <nm-text size="sm" weight="medium" class="text-primary-foreground">
                Get started
              </nm-text>
              <nm-icon [icon]="ArrowRightIcon" [size]="16" />
            </button>

            <a k-button variant="ghost" size="lg" href="#feature-1">
              <nm-text size="sm" weight="medium">Compare workflows</nm-text>
              <nm-icon [icon]="ArrowRightIcon" [size]="16" />
            </a>
          </nm-row>
        </nm-stack>
      </nm-container>
    </nm-band>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmFeatureGovernanceSection {
  private readonly studioActions = inject(StudioActionsService);

  protected readonly ArrowRightIcon = LucideArrowRight;
  protected readonly clusterIcons = [
    LucideCpu,
    LucideLayers,
    LucideGitBranch,
    LucideShieldCheck,
    LucideDatabase,
  ];

  copyCloneCommand(): void {
    this.studioActions.copyCloneCommand();
  }
}
