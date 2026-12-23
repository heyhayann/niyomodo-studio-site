import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';
import { type LucideIcon } from '@lucide/angular';
import { NmIcon } from '../icon/icon.component';

@Component({
  selector: 'nm-icon-cluster',
  standalone: true,
  imports: [NmIcon],
  template: `
    <div class="inline-flex items-center justify-center -space-x-2.5">
      @for (icon of icons(); track $index) {
        <div
          class="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-xs ring-2 ring-background"
        >
          <nm-icon [icon]="icon" [size]="16" />
        </div>
      }
    </div>
  `,
  host: { class: 'inline-flex' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmIconCluster {
  readonly icons = input.required<readonly LucideIcon[]>();
}
