import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import {
  KH2Directive,
  KProgress,
  KSeparatorDirective,
  KTabContent,
  KTabList,
  KTabs,
  KTabTrigger,
} from 'kobo-ui';
import {
  NmBand,
  NmContainer,
  NmGrid,
  NmRow,
  NmStack,
  NmSurface,
  NmText,
} from '../../shared';

interface AgentRoleRow {
  readonly role: string;
  readonly runtime: string;
  readonly model: string;
}

interface WorkflowStage {
  readonly step: string;
  readonly state: string;
}

@Component({
  selector: 'nm-feature-orchestration-section',
  standalone: true,
  imports: [
    KH2Directive,
    KProgress,
    KSeparatorDirective,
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
  ],
  template: `
    <nm-band sectionId="feature-2" [bordered]="true">
      <nm-container>
        <nm-grid [cols]="2" alignItems="start" gap="xl">
          <nm-surface variant="muted" padding="md">
            <k-tabs [(value)]="activeTab">
              <k-tab-list>
                <k-tab-trigger value="roles">Roles</k-tab-trigger>
                <k-tab-trigger value="states">State Machine</k-tab-trigger>
              </k-tab-list>

              <k-tab-content value="roles" class="pt-4">
                <nm-stack gap="sm">
                  @for (item of roles; track item.role; let last = $last) {
                    <nm-row justify="between" gap="md">
                      <nm-text size="sm" weight="medium">{{ item.role }}</nm-text>
                      <nm-row gap="md">
                        <nm-text size="xs" tone="muted" [mono]="true">{{ item.runtime }}</nm-text>
                        <nm-text size="xs" tone="primary" [mono]="true">{{ item.model }}</nm-text>
                      </nm-row>
                    </nm-row>
                    @if (!last) {
                      <hr k-separator />
                    }
                  }
                </nm-stack>
              </k-tab-content>

              <k-tab-content value="states" class="pt-4">
                <nm-stack gap="md">
                  <nm-row justify="between">
                    <nm-text size="xs" tone="muted" [mono]="true">RUN PROGRESS</nm-text>
                    <nm-text size="xs" weight="semibold" [mono]="true">72%</nm-text>
                  </nm-row>
                  <k-progress [value]="72" />

                  <nm-stack gap="sm">
                    @for (stage of stages; track stage.step; let last = $last) {
                      <nm-row justify="between" gap="md">
                        <nm-text size="sm" weight="medium">{{ stage.step }}</nm-text>
                        <nm-text
                          size="xs"
                          [tone]="stage.state === 'Verified' ? 'success' : stage.state === 'Active' ? 'primary' : 'muted'"
                          [mono]="true"
                        >
                          {{ stage.state }}
                        </nm-text>
                      </nm-row>
                      @if (!last) {
                        <hr k-separator />
                      }
                    }
                  </nm-stack>
                </nm-stack>
              </k-tab-content>
            </k-tabs>
          </nm-surface>

          <nm-stack gap="lg">
            <nm-text tone="primary" size="xs" weight="semibold" [mono]="true">
              02 / ORCHESTRATION
            </nm-text>

            <h2 k-h2 class="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Any model, any runtime, one state machine.
            </h2>

            <nm-stack gap="md">
              <nm-row justify="between" alignItems="start" gap="md">
                <nm-text size="sm" weight="semibold">Provider-Agnostic Routing</nm-text>
                <nm-text tone="muted" size="sm" class="text-right">
                  Assign different models per role without lock-in.
                </nm-text>
              </nm-row>
              <hr k-separator />

              <nm-row justify="between" alignItems="start" gap="md">
                <nm-text size="sm" weight="semibold">Unified Runtime Adapters</nm-text>
                <nm-text tone="muted" size="sm" class="text-right">
                  Swap local CLIs and API workers behind one port.
                </nm-text>
              </nm-row>
              <hr k-separator />

              <nm-row justify="between" alignItems="start" gap="md">
                <nm-text size="sm" weight="semibold">Explicit Approval Gates</nm-text>
                <nm-text tone="muted" size="sm" class="text-right">
                  Pause at Planning and Reviewing before changes land.
                </nm-text>
              </nm-row>
            </nm-stack>
          </nm-stack>
        </nm-grid>
      </nm-container>
    </nm-band>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmFeatureOrchestrationSection {
  protected readonly activeTab = signal<string>('roles');

  protected readonly roles: readonly AgentRoleRow[] = [
    { role: 'Architect', runtime: 'api-worker', model: 'reasoning-tier' },
    { role: 'Builder', runtime: 'cli-runtime', model: 'coding-tier' },
    { role: 'Reviewer', runtime: 'api-worker', model: 'audit-tier' },
    { role: 'Tester', runtime: 'sandbox-cli', model: 'fast-tier' },
  ];

  protected readonly stages: readonly WorkflowStage[] = [
    { step: 'Planning', state: 'Verified' },
    { step: 'Awaiting Approval', state: 'Verified' },
    { step: 'Developing', state: 'Active' },
    { step: 'Testing', state: 'Pending' },
    { step: 'Reviewing', state: 'Pending' },
  ];
}
