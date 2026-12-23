import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { LucideArrowRight, LucideTerminal } from '@lucide/angular';
import { KButtonDirective, KH1Directive, KToastService } from 'kobo-ui';
import { NmBand, NmContainer, NmIcon, NmRow, NmStack, NmText } from '../../shared';

@Component({
  selector: 'nm-hero-section',
  standalone: true,
  imports: [
    KButtonDirective,
    KH1Directive,
    NmBand,
    NmContainer,
    NmStack,
    NmRow,
    NmText,
    NmIcon,
  ],
  template: `
    <nm-band [bordered]="false" spacing="hero">
      <nm-container>
        <nm-stack gap="lg" class="mx-auto max-w-2xl items-center text-center">
          <nm-text tone="primary" size="xs" weight="semibold" [mono]="true">
            NIYOMODO BY HEYHAYANN
          </nm-text>

          <h1 k-h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Build in a new mode.
          </h1>

          <nm-row justify="center" gap="sm" [wrap]="true">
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

          <nm-row justify="center" gap="md" [wrap]="true">
            <nm-text tone="muted" size="xs" [mono]="true">Rust Core :6767</nm-text>
            <nm-text tone="muted" size="xs" [mono]="true">Angular + Kobo UI</nm-text>
            <nm-text tone="muted" size="xs" [mono]="true">Local SQLite</nm-text>
          </nm-row>
        </nm-stack>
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
