import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import {
  KH2Directive,
  KSeparatorDirective,
  KTableBodyDirective,
  KTableCellDirective,
  KTableDirective,
  KTableHeadCellDirective,
  KTableHeadDirective,
  KTableRowDirective,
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

interface DecisionRow {
  readonly id: string;
  readonly title: string;
  readonly scope: string;
  readonly status: 'Approved' | 'Enforced' | 'Locked';
}

@Component({
  selector: 'nm-feature-workspace-section',
  standalone: true,
  imports: [
    KH2Directive,
    KSeparatorDirective,
    KTableDirective,
    KTableHeadDirective,
    KTableBodyDirective,
    KTableRowDirective,
    KTableHeadCellDirective,
    KTableCellDirective,
    NmBand,
    NmContainer,
    NmGrid,
    NmStack,
    NmRow,
    NmSurface,
    NmText,
  ],
  template: `
    <nm-band sectionId="feature-1" [bordered]="true">
      <nm-container>
        <nm-grid [cols]="2" alignItems="start" gap="xl">
          <nm-stack gap="lg">
            <nm-text tone="primary" size="xs" weight="semibold" [mono]="true">
              01 / WORKSPACE
            </nm-text>

            <h2 k-h2 class="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Your architecture rules stay explicit.
            </h2>

            <nm-stack gap="md">
              <nm-row justify="between" alignItems="start" gap="md">
                <nm-text size="sm" weight="semibold">Project Constitutions</nm-text>
                <nm-text tone="muted" size="sm" class="text-right">
                  Stack boundaries pinned at repository root.
                </nm-text>
              </nm-row>
              <hr k-separator />

              <nm-row justify="between" alignItems="start" gap="md">
                <nm-text size="sm" weight="semibold">Decision Log</nm-text>
                <nm-text tone="muted" size="sm" class="text-right">
                  Conflicts surface instead of silent overrides.
                </nm-text>
              </nm-row>
              <hr k-separator />

              <nm-row justify="between" alignItems="start" gap="md">
                <nm-text size="sm" weight="semibold">Scoped Skills</nm-text>
                <nm-text tone="muted" size="sm" class="text-right">
                  Markdown rules stored in .agents/skills/.
                </nm-text>
              </nm-row>
            </nm-stack>
          </nm-stack>

          <nm-surface variant="outline" padding="none" class="overflow-hidden">
            <table k-table>
              <thead k-thead>
                <tr k-tr>
                  <th k-th>Decision</th>
                  <th k-th>Scope</th>
                  <th k-th class="text-right">State</th>
                </tr>
              </thead>
              <tbody k-tbody>
                @for (row of decisions; track row.id) {
                  <tr k-tr>
                    <td k-td>
                      <nm-stack gap="xs">
                        <nm-text size="xs" tone="muted" [mono]="true">{{ row.id }}</nm-text>
                        <nm-text size="sm" weight="medium">{{ row.title }}</nm-text>
                      </nm-stack>
                    </td>
                    <td k-td>
                      <nm-text size="sm" tone="muted">{{ row.scope }}</nm-text>
                    </td>
                    <td k-td class="text-right">
                      <nm-text
                        size="xs"
                        [tone]="row.status === 'Approved' ? 'success' : 'primary'"
                        weight="medium"
                        [mono]="true"
                      >
                        {{ row.status }}
                      </nm-text>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </nm-surface>
        </nm-grid>
      </nm-container>
    </nm-band>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmFeatureWorkspaceSection {
  protected readonly decisions: readonly DecisionRow[] = [
    {
      id: 'ADR-01',
      title: 'Gateway Port Separation',
      scope: 'core/ports',
      status: 'Approved',
    },
    {
      id: 'ADR-02',
      title: 'Kobo UI + Semantic Tokens',
      scope: 'features/**',
      status: 'Enforced',
    },
    {
      id: 'ADR-03',
      title: 'Local SQLite Authority',
      scope: '127.0.0.1:6767',
      status: 'Locked',
    },
  ];
}
