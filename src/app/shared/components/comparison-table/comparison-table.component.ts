import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';
import { LucideCheck, LucideX } from '@lucide/angular';
import { NmIcon } from '../icon/icon.component';

export interface ComparisonRow {
  readonly label: string;
  readonly baseline: string;
  readonly niyomodo: string;
}

@Component({
  selector: 'nm-comparison-table',
  standalone: true,
  imports: [NmIcon],
  template: `
    <div class="w-full overflow-x-auto">
      <table class="w-full border-separate border-spacing-0 text-left">
        <thead>
          <tr>
            <th class="w-44 pb-3 pr-4 text-xs font-normal text-muted-foreground"></th>
            <th class="pb-3 px-4 text-xs font-medium text-muted-foreground">
              {{ baselineTitle() }}
            </th>
            <th
              class="rounded-t-xl border-x border-t border-border bg-card px-5 py-3.5 text-xs font-semibold text-primary"
            >
              {{ highlightTitle() }}
            </th>
          </tr>
        </thead>
        <tbody>
          @for (row of rows(); track row.label; let last = $last) {
            <tr>
              <td
                [class]="
                  'py-4 pr-4 text-sm text-muted-foreground ' +
                  (last ? '' : 'border-b border-border')
                "
              >
                {{ row.label }}
              </td>
              <td
                [class]="
                  'px-4 py-4 text-sm text-muted-foreground ' +
                  (last ? '' : 'border-b border-border')
                "
              >
                <span class="inline-flex items-center gap-2.5">
                  <nm-icon [icon]="XIcon" class="text-muted-foreground/70" [size]="14" />
                  <span>{{ row.baseline }}</span>
                </span>
              </td>
              <td
                [class]="
                  'border-x border-border bg-card px-5 py-4 text-sm font-medium text-foreground ' +
                  (last ? 'rounded-b-xl border-b' : 'border-b border-border')
                "
              >
                <span class="inline-flex items-center gap-2.5">
                  <nm-icon [icon]="CheckIcon" class="text-primary" [size]="14" />
                  <span>{{ row.niyomodo }}</span>
                </span>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  host: { class: 'block w-full' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmComparisonTable {
  readonly baselineTitle = input.required<string>();
  readonly highlightTitle = input.required<string>();
  readonly rows = input.required<readonly ComparisonRow[]>();

  protected readonly XIcon = LucideX;
  protected readonly CheckIcon = LucideCheck;
}
