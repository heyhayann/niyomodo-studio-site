import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject, input } from '@angular/core';
import { LucideCopy } from '@lucide/angular';
import { KButtonDirective, KScrollArea, KToastService } from 'kobo-ui';
import { NmIcon } from '../icon/icon.component';

@Component({
  selector: 'nm-code-block',
  standalone: true,
  imports: [KScrollArea, KButtonDirective, NmIcon],
  template: `
    <div class="overflow-hidden rounded-lg border border-border bg-muted/40">
      <div class="flex items-center justify-between border-b border-border bg-muted/70 px-3 py-1.5">
        <span class="font-mono text-xs font-medium text-foreground">{{ title() }}</span>
        <div class="flex items-center gap-2">
          @if (language()) {
            <span class="font-mono text-[11px] text-muted-foreground">{{ language() }}</span>
          }
          <button k-button variant="ghost" size="icon-sm" (click)="copyCode()" aria-label="Copy code">
            <nm-icon [icon]="CopyIcon" class="h-3.5 w-3.5" [size]="14" />
          </button>
        </div>
      </div>
      <k-scroll-area class="max-h-72 w-full p-3">
        <pre class="font-mono text-xs leading-relaxed text-foreground whitespace-pre-wrap">{{ code() }}</pre>
      </k-scroll-area>
    </div>
  `,
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmCodeBlock {
  readonly title = input<string>('snippet');
  readonly language = input<string>('');
  readonly code = input.required<string>();

  private readonly toast = inject(KToastService);
  protected readonly CopyIcon = LucideCopy;

  copyCode(): void {
    navigator.clipboard?.writeText(this.code()).catch(() => {});
    this.toast.show({
      title: 'Copied to clipboard',
      description: `${this.title()} copied.`,
      variant: 'default',
      duration: 2000,
    });
  }
}
