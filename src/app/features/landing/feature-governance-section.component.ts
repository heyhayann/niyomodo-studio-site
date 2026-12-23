import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { LucideDatabase, LucideShieldCheck, LucideWallet } from '@lucide/angular';
import { KH2Directive, KProgress, KSeparatorDirective } from 'kobo-ui';
import {
  NmBand,
  NmContainer,
  NmGrid,
  NmIcon,
  NmRow,
  NmStack,
  NmText,
} from '../../shared';

@Component({
  selector: 'nm-feature-governance-section',
  standalone: true,
  imports: [
    KH2Directive,
    KProgress,
    KSeparatorDirective,
    NmBand,
    NmContainer,
    NmGrid,
    NmStack,
    NmRow,
    NmText,
    NmIcon,
  ],
  template: `
    <nm-band sectionId="feature-3" [bordered]="true">
      <nm-container>
        <nm-stack gap="xl">
          <nm-stack gap="sm">
            <nm-text tone="primary" size="xs" weight="semibold" [mono]="true">
              03 / GOVERNANCE
            </nm-text>

            <h2 k-h2 class="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Reserved budgets and verified execution.
            </h2>
          </nm-stack>

          <nm-grid [cols]="3" alignItems="start" gap="lg">
            <nm-stack gap="md">
              <hr k-separator />
              <nm-row gap="xs">
                <nm-icon [icon]="WalletIcon" class="text-primary" [size]="16" />
                <nm-text size="base" weight="semibold">Budget Reservations</nm-text>
              </nm-row>
              <nm-text tone="muted" size="sm">
                Lock spend ceilings per run before tokens leave your account.
              </nm-text>
              <k-progress [value]="64" />
              <nm-text tone="muted" size="xs" [mono]="true">
                $12.80 / $20.00 project cap
              </nm-text>
            </nm-stack>

            <nm-stack gap="md">
              <hr k-separator />
              <nm-row gap="xs">
                <nm-icon [icon]="ShieldIcon" class="text-primary" [size]="16" />
                <nm-text size="base" weight="semibold">Platform-Verified Evidence</nm-text>
              </nm-row>
              <nm-text tone="muted" size="sm">
                Separate agent-reported claims from real compiler and test exits.
              </nm-text>
              <nm-text tone="success" size="xs" [mono]="true">
                cargo test · ng build · exit 0
              </nm-text>
            </nm-stack>

            <nm-stack gap="md">
              <hr k-separator />
              <nm-row gap="xs">
                <nm-icon [icon]="DatabaseIcon" class="text-primary" [size]="16" />
                <nm-text size="base" weight="semibold">Local SQLite Authority</nm-text>
              </nm-row>
              <nm-text tone="muted" size="sm">
                Rust Core persists every task, approval, and usage record on disk.
              </nm-text>
              <nm-text tone="muted" size="xs" [mono]="true">
                ~/.niyomodo/data/niyomodo.db
              </nm-text>
            </nm-stack>
          </nm-grid>
        </nm-stack>
      </nm-container>
    </nm-band>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmFeatureGovernanceSection {
  protected readonly WalletIcon = LucideWallet;
  protected readonly ShieldIcon = LucideShieldCheck;
  protected readonly DatabaseIcon = LucideDatabase;
}
