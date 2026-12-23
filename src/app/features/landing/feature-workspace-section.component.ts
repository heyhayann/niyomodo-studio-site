import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { KH2Directive } from 'kobo-ui';
import {
  type ComparisonRow,
  NmBand,
  NmComparisonTable,
  NmContainer,
  NmStack,
  NmText,
} from '../../shared';

@Component({
  selector: 'nm-feature-workspace-section',
  standalone: true,
  imports: [
    KH2Directive,
    NmBand,
    NmContainer,
    NmStack,
    NmText,
    NmComparisonTable,
  ],
  template: `
    <nm-band sectionId="feature-1" [bordered]="true">
      <nm-container>
        <nm-stack gap="xl">
          <nm-stack gap="sm">
            <nm-text tone="primary" size="xs" weight="semibold" [mono]="true">
              01 / WORKSPACE
            </nm-text>

            <h2 k-h2 class="border-b-0 pb-0 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Every AI tool keeps its own rules.
            </h2>
          </nm-stack>

          <nm-comparison-table
            baselineTitle="Isolated AI sessions"
            highlightTitle="With Niyomodo"
            [rows]="comparisonRows"
          />
        </nm-stack>
      </nm-container>
    </nm-band>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmFeatureWorkspaceSection {
  protected readonly comparisonRows: readonly ComparisonRow[] = [
    {
      label: 'Architecture rules',
      baseline: 'Re-explained in every new chat',
      niyomodo: 'Pinned in one Project Constitution',
    },
    {
      label: 'Decision history',
      baseline: 'Buried in terminal logs',
      niyomodo: 'Explicitly approved before code runs',
    },
    {
      label: 'Project skills',
      baseline: 'Copied manually across tools',
      niyomodo: 'Scoped in .agents/skills/ per repo',
    },
    {
      label: 'Model routing',
      baseline: 'Locked to one vendor client',
      niyomodo: 'Assigned per role across providers',
    },
    {
      label: 'Verification',
      baseline: 'Unchecked agent claims',
      niyomodo: 'Platform-verified build and test logs',
    },
  ];
}
