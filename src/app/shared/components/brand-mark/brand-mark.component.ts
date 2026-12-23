import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';
import { cn } from '../../../core/utils/cn';

@Component({
  selector: 'nm-brand-mark',
  standalone: true,
  template: `
    <div [class]="wrapperClasses()">
      <div [class]="emblemClasses()" aria-hidden="true">
        <span class="font-bold tracking-tight text-white">N</span>
      </div>
      @if (!iconOnly()) {
        <div class="flex min-w-0 flex-col leading-none">
          <span class="truncate text-sm font-semibold tracking-tight text-foreground">
            Niyomodo
          </span>
          @if (showSubtitle()) {
            <span class="truncate text-[11px] text-muted-foreground">
              by heyhayann
            </span>
          }
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmBrandMark {
  readonly iconOnly = input<boolean>(false);
  readonly showSubtitle = input<boolean>(true);
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly class = input<string>('');

  protected readonly wrapperClasses = computed(() =>
    cn('inline-flex items-center gap-2.5 select-none', this.class())
  );

  protected readonly emblemClasses = computed(() => {
    const dims =
      this.size() === 'sm'
        ? 'h-6 w-6 text-xs rounded-md'
        : this.size() === 'lg'
          ? 'h-9 w-9 text-base rounded-lg'
          : 'h-7 w-7 text-sm rounded-md';
    return cn(
      'nm-brand-gradient flex shrink-0 items-center justify-center shadow-sm ring-1 ring-white/15',
      dims
    );
  });
}
