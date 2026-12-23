import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { LucideArrowRight, LucideTerminal } from '@lucide/angular';
import {
  KButtonDirective,
  KH1Directive,
  KTabContent,
  KTabList,
  KTabs,
  KTabTrigger,
  KToastService,
} from 'kobo-ui';
import {
  NmBand,
  NmCodeBlock,
  NmContainer,
  NmGrid,
  NmIcon,
  NmRow,
  NmStack,
  NmSurface,
  NmText,
} from '../../shared';

@Component({
  selector: 'nm-hero-section',
  standalone: true,
  imports: [
    KButtonDirective,
    KH1Directive,
    KTabs,
    KTabList,
    KTabTrigger,
    KTabContent,
    NmBand,
    NmContainer,
    NmGrid,
    NmStack,
    NmRow,
    NmSurface,
    NmText,
    NmIcon,
    NmCodeBlock,
  ],
  template: `
    <nm-band [bordered]="false" spacing="hero">
      <nm-container>
        <nm-grid [cols]="2" alignItems="center" gap="xl">
          <nm-stack gap="lg">
            <nm-text tone="primary" size="xs" weight="semibold" [mono]="true">
              NIYOMODO BY HEYHAYANN
            </nm-text>

            <h1 k-h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Build in a new mode.
            </h1>

            <nm-row gap="sm" [wrap]="true">
              <button k-button variant="default" size="lg" (click)="copyCloneCommand()">
                <nm-icon [icon]="TerminalIcon" [size]="16" />
                <nm-text size="sm" weight="medium" class="text-primary-foreground">
                  Clone Local Studio
                </nm-text>
                <nm-icon [icon]="ArrowRightIcon" [size]="16" />
              </button>

              <a k-button variant="outline" size="lg" href="#feature-1">
                Explore Features
              </a>
            </nm-row>

            <nm-row gap="md" [wrap]="true">
              <nm-text tone="muted" size="xs" [mono]="true">Rust Core :6767</nm-text>
              <nm-text tone="muted" size="xs" [mono]="true">Angular + Kobo UI</nm-text>
              <nm-text tone="muted" size="xs" [mono]="true">Local SQLite</nm-text>
            </nm-row>
          </nm-stack>

          <nm-surface variant="muted" padding="md">
            <k-tabs [(value)]="activeTab">
              <k-tab-list>
                <k-tab-trigger value="constitution">Constitution</k-tab-trigger>
                <k-tab-trigger value="workflow">Workflow</k-tab-trigger>
                <k-tab-trigger value="evidence">Evidence</k-tab-trigger>
              </k-tab-list>

              <k-tab-content value="constitution" class="pt-3">
                <nm-code-block
                  title="project-constitution.md"
                  language="markdown"
                  [code]="constitutionSnippet"
                />
              </k-tab-content>

              <k-tab-content value="workflow" class="pt-3">
                <nm-code-block
                  title="workflow.state"
                  language="json"
                  [code]="workflowSnippet"
                />
              </k-tab-content>

              <k-tab-content value="evidence" class="pt-3">
                <nm-code-block
                  title="platform-verify.log"
                  language="shell"
                  [code]="evidenceSnippet"
                />
              </k-tab-content>
            </k-tabs>
          </nm-surface>
        </nm-grid>
      </nm-container>
    </nm-band>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmHeroSection {
  private readonly toast = inject(KToastService);

  protected readonly TerminalIcon = LucideTerminal;
  protected readonly ArrowRightIcon = LucideArrowRight;
  protected readonly activeTab = signal<string>('constitution');

  protected readonly constitutionSnippet = `# Project Constitution
- Gateway Port: NiyomodoGatewayPort (127.0.0.1:6767)
- UI Layer: Kobo UI + semantic design tokens only
- Authority: Explicit human approval before Developing`;

  protected readonly workflowSnippet = `{
  "workflow": "add-budget-reservation",
  "state": "Awaiting Approval",
  "agentRole": "Architect",
  "reservedUsd": 1.25
}`;

  protected readonly evidenceSnippet = `$ cargo test && npm run build
test api_tests::budget_reservation ... ok
✔ Validated templates with 0 violations.`;

  copyCloneCommand(): void {
    const cmd = 'git clone https://github.com/heyhayann/niyomodo-studio.git';
    navigator.clipboard?.writeText(cmd).catch(() => {});
    this.toast.show({
      title: 'Clone command copied',
      description: cmd,
      variant: 'default',
      duration: 3000,
    });
  }
}
