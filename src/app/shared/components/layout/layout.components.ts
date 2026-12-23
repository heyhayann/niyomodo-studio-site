import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';
import { cn } from '../../../core/utils/cn';

@Component({
  selector: 'nm-shell-frame',
  standalone: true,
  template: `<div class="min-h-screen bg-background text-foreground flex flex-col"><ng-content /></div>`,
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmShellFrame {}

@Component({
  selector: 'nm-header-bar',
  standalone: true,
  template: `
    <header class="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xs">
      <div class="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6">
        <ng-content />
      </div>
    </header>
  `,
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmHeaderBar {}

@Component({
  selector: 'nm-main-canvas',
  standalone: true,
  template: `
    <main class="flex-1">
      <ng-content />
    </main>
  `,
  host: { class: 'block flex-1' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmMainCanvas {}

@Component({
  selector: 'nm-footer-bar',
  standalone: true,
  template: `
    <footer class="border-t border-border bg-background">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8">
        <ng-content />
      </div>
    </footer>
  `,
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmFooterBar {}

@Component({
  selector: 'nm-container',
  standalone: true,
  template: `<div [class]="classes()"><ng-content /></div>`,
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmContainer {
  readonly class = input<string>('');
  protected readonly classes = computed(() =>
    cn('mx-auto w-full max-w-6xl px-6', this.class())
  );
}

@Component({
  selector: 'nm-band',
  standalone: true,
  template: `
    <section [attr.id]="sectionId() || null" [class]="classes()">
      <ng-content />
    </section>
  `,
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmBand {
  readonly sectionId = input<string>('');
  readonly bordered = input<boolean>(true);
  readonly spacing = input<'hero' | 'section'>('section');
  readonly class = input<string>('');

  protected readonly classes = computed(() =>
    cn(
      this.bordered() ? 'border-t border-border' : '',
      this.spacing() === 'hero' ? 'py-16 lg:py-24' : 'py-16 lg:py-20',
      this.class()
    )
  );
}

@Component({
  selector: 'nm-stack',
  standalone: true,
  template: `<ng-content />`,
  host: { '[class]': 'classes()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmStack {
  readonly gap = input<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md');
  readonly class = input<string>('');

  protected readonly classes = computed(() => {
    const g =
      this.gap() === 'xs'
        ? 'gap-1.5'
        : this.gap() === 'sm'
          ? 'gap-2.5'
          : this.gap() === 'lg'
            ? 'gap-6'
            : this.gap() === 'xl'
              ? 'gap-10'
              : 'gap-4';
    return cn('flex flex-col', g, this.class());
  });
}

@Component({
  selector: 'nm-row',
  standalone: true,
  template: `<ng-content />`,
  host: { '[class]': 'classes()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmRow {
  readonly justify = input<'start' | 'between' | 'end' | 'center'>('start');
  readonly alignItems = input<'start' | 'center' | 'end' | 'stretch'>('center');
  readonly wrap = input<boolean>(false);
  readonly gap = input<'xs' | 'sm' | 'md' | 'lg'>('sm');
  readonly class = input<string>('');

  protected readonly classes = computed(() => {
    const j =
      this.justify() === 'between'
        ? 'justify-between'
        : this.justify() === 'end'
          ? 'justify-end'
          : this.justify() === 'center'
            ? 'justify-center'
            : 'justify-start';
    const a =
      this.alignItems() === 'start'
        ? 'items-start'
        : this.alignItems() === 'end'
          ? 'items-end'
          : this.alignItems() === 'stretch'
            ? 'items-stretch'
            : 'items-center';
    const g =
      this.gap() === 'xs'
        ? 'gap-1.5'
        : this.gap() === 'md'
          ? 'gap-4'
          : this.gap() === 'lg'
            ? 'gap-6'
            : 'gap-2.5';
    return cn('flex', j, a, g, this.wrap() ? 'flex-wrap' : '', this.class());
  });
}

@Component({
  selector: 'nm-grid',
  standalone: true,
  template: `<ng-content />`,
  host: { '[class]': 'classes()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmGrid {
  readonly cols = input<1 | 2 | 3>(3);
  readonly alignItems = input<'start' | 'center' | 'stretch'>('stretch');
  readonly gap = input<'sm' | 'md' | 'lg' | 'xl'>('lg');
  readonly class = input<string>('');

  protected readonly classes = computed(() => {
    const c =
      this.cols() === 1
        ? 'grid-cols-1'
        : this.cols() === 2
          ? 'grid-cols-1 lg:grid-cols-2'
          : 'grid-cols-1 md:grid-cols-3';
    const a =
      this.alignItems() === 'start'
        ? 'items-start'
        : this.alignItems() === 'center'
          ? 'items-center'
          : 'items-stretch';
    const g =
      this.gap() === 'sm'
        ? 'gap-4'
        : this.gap() === 'md'
          ? 'gap-6'
          : this.gap() === 'xl'
            ? 'gap-12'
            : 'gap-8';
    return cn('grid', c, a, g, this.class());
  });
}

@Component({
  selector: 'nm-surface',
  standalone: true,
  template: `<ng-content />`,
  host: { '[class]': 'classes()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmSurface {
  readonly variant = input<'muted' | 'outline' | 'accent'>('outline');
  readonly padding = input<'none' | 'sm' | 'md' | 'lg'>('md');
  readonly class = input<string>('');

  protected readonly classes = computed(() => {
    const v =
      this.variant() === 'muted'
        ? 'bg-muted/50 text-foreground border border-border'
        : this.variant() === 'accent'
          ? 'bg-accent/50 text-accent-foreground border border-primary/20'
          : 'bg-background text-foreground border border-border';
    const p =
      this.padding() === 'none'
        ? 'p-0'
        : this.padding() === 'sm'
          ? 'p-3'
          : this.padding() === 'lg'
            ? 'p-6'
            : 'p-4';
    return cn('block rounded-lg', v, p, this.class());
  });
}

@Component({
  selector: 'nm-text',
  standalone: true,
  template: `<ng-content />`,
  host: { '[class]': 'classes()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmText {
  readonly tone = input<'default' | 'muted' | 'primary' | 'success'>('default');
  readonly size = input<'xs' | 'sm' | 'base' | 'lg'>('sm');
  readonly weight = input<'normal' | 'medium' | 'semibold' | 'bold'>('normal');
  readonly mono = input<boolean>(false);
  readonly block = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly classes = computed(() => {
    const t =
      this.tone() === 'muted'
        ? 'text-muted-foreground'
        : this.tone() === 'primary'
          ? 'text-primary'
          : this.tone() === 'success'
            ? 'text-success'
            : 'text-foreground';
    const s =
      this.size() === 'xs'
        ? 'text-xs'
        : this.size() === 'base'
          ? 'text-base'
          : this.size() === 'lg'
            ? 'text-lg'
            : 'text-sm';
    const w =
      this.weight() === 'medium'
        ? 'font-medium'
        : this.weight() === 'semibold'
          ? 'font-semibold'
          : this.weight() === 'bold'
            ? 'font-bold'
            : 'font-normal';
    return cn(
      this.block() ? 'block' : 'inline',
      t,
      s,
      w,
      this.mono() ? 'font-mono tabular-nums' : '',
      this.class()
    );
  });
}

@Component({
  selector: 'nm-anchor',
  standalone: true,
  template: `<a [href]="href()" [class]="classes()"><ng-content /></a>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmAnchor {
  readonly href = input.required<string>();
  readonly class = input<string>('');
  protected readonly classes = computed(() =>
    cn('text-sm font-medium text-muted-foreground hover:text-foreground transition-colors no-underline', this.class())
  );
}
