import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';
import { type LucideIcon } from '@lucide/angular';

@Component({
  selector: 'nm-icon',
  standalone: true,
  imports: [NgComponentOutlet],
  template: `<ng-container *ngComponentOutlet="icon(); inputs: outletInputs()" />`,
  host: { class: 'inline-flex shrink-0 items-center justify-center' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmIcon {
  readonly icon = input.required<LucideIcon>();
  readonly class = input<string>('h-4 w-4');
  readonly size = input<number | string>(16);

  protected readonly outletInputs = computed(() => ({
    class: 'shrink-0',
    size: this.size(),
  }));
}
