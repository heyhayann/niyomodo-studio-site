import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import {
  KAvatar,
  KAvatarFallback,
  KBubble,
  KH2Directive,
  KMessage,
  KSeparatorDirective,
} from 'kobo-ui';
import { NmBand, NmContainer, NmRow, NmStack, NmSurface, NmText } from '../../shared';

interface ChatTurn {
  readonly id: string;
  readonly roundLabel?: string;
  readonly senderType: 'orchestrator' | 'agent';
  readonly senderName: string;
  readonly initials: string;
  readonly avatarClass: string;
  readonly toName?: string;
  readonly modelName?: string;
  readonly content: string;
}

@Component({
  selector: 'nm-feature-orchestration-section',
  standalone: true,
  imports: [
    KAvatar,
    KAvatarFallback,
    KBubble,
    KH2Directive,
    KMessage,
    KSeparatorDirective,
    NmBand,
    NmContainer,
    NmStack,
    NmRow,
    NmSurface,
    NmText,
  ],
  template: `
    <nm-band sectionId="feature-2" [bordered]="true">
      <nm-container>
        <nm-stack gap="xl">
          <nm-stack gap="sm">
            <nm-text tone="primary" size="xs" weight="semibold" [mono]="true">
              02 / ORCHESTRATION
            </nm-text>

            <h2 k-h2 class="border-b-0 pb-0 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              You orchestrate. Agents coordinate.
            </h2>
          </nm-stack>

          <nm-surface variant="muted" padding="lg">
            <nm-stack gap="md">
              <nm-row justify="between" [wrap]="true" gap="sm">
                <nm-text size="xs" weight="semibold" [mono]="true">
                  WORK ROOM · MULTI-AGENT SESSION
                </nm-text>
                <nm-text size="xs" tone="muted" [mono]="true">
                  You (Orchestrator) + Architect · Developer · Tester · Reviewer
                </nm-text>
              </nm-row>

              <hr k-separator />

              <nm-stack gap="md">
                @for (turn of chatTurns; track turn.id) {
                  @if (turn.roundLabel) {
                    <nm-row justify="center" class="py-1">
                      <nm-text size="xs" tone="muted" [mono]="true">
                        {{ turn.roundLabel }}
                      </nm-text>
                    </nm-row>
                  }

                  <k-message class="p-0">
                    @if (turn.senderType === 'orchestrator') {
                      <nm-row justify="end" alignItems="start" gap="sm">
                        <nm-stack gap="xs" class="items-end">
                          <nm-text size="xs" tone="muted" [mono]="true">
                            You · Orchestrator
                          </nm-text>
                          <k-bubble variant="sent" class="max-w-xl">
                            <nm-text size="sm" class="text-primary-foreground">
                              {{ turn.content }}
                            </nm-text>
                          </k-bubble>
                        </nm-stack>
                        <k-avatar size="sm" class="mt-5 shrink-0">
                          <k-avatar-fallback class="bg-primary text-primary-foreground text-xs font-semibold">
                            {{ turn.initials }}
                          </k-avatar-fallback>
                        </k-avatar>
                      </nm-row>
                    } @else {
                      <nm-row justify="start" alignItems="start" gap="sm">
                        <k-avatar size="sm" class="mt-5 shrink-0">
                          <k-avatar-fallback [class]="turn.avatarClass">
                            {{ turn.initials }}
                          </k-avatar-fallback>
                        </k-avatar>
                        <nm-stack gap="xs" class="min-w-0 flex-1 items-start">
                          <nm-row gap="xs" [wrap]="true">
                            <nm-text size="xs" weight="semibold">{{ turn.senderName }}</nm-text>
                            <nm-text size="xs" tone="primary">→ {{ turn.toName }}</nm-text>
                            <nm-text size="xs" tone="muted" [mono]="true">
                              {{ turn.modelName }}
                            </nm-text>
                          </nm-row>
                          <k-bubble variant="received" class="max-w-2xl">
                            <nm-text size="sm">{{ turn.content }}</nm-text>
                          </k-bubble>
                        </nm-stack>
                      </nm-row>
                    }
                  </k-message>
                }
              </nm-stack>
            </nm-stack>
          </nm-surface>
        </nm-stack>
      </nm-container>
    </nm-band>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class NmFeatureOrchestrationSection {
  protected readonly chatTurns: readonly ChatTurn[] = [
    {
      id: 'turn-1',
      senderType: 'orchestrator',
      senderName: 'Orchestrator',
      initials: 'OR',
      avatarClass: 'bg-primary text-primary-foreground text-xs font-semibold',
      content:
        'Add pre-flight budget reservations before any agent run starts, and verify with Rust API tests.',
    },
    {
      id: 'turn-2',
      roundLabel: 'Round 1 · Planning & Architecture',
      senderType: 'agent',
      senderName: 'Architect',
      initials: 'AR',
      avatarClass: 'bg-accent text-accent-foreground border border-border text-xs font-semibold',
      toName: 'Developer',
      modelName: 'claude-sonnet-4',
      content:
        'Lock estimated cost in SQLite via NiyomodoGatewayPort before dispatching runtime workers. Release unused reserve on completion.',
    },
    {
      id: 'turn-3',
      senderType: 'agent',
      senderName: 'Developer',
      initials: 'DV',
      avatarClass: 'bg-secondary text-secondary-foreground border border-border text-xs font-semibold',
      toName: 'Tester',
      modelName: 'gpt-5-codex',
      content:
        'Implemented reserve_budget() and release_reservation() in work_orchestrator.rs with atomic SQLite transactions.',
    },
    {
      id: 'turn-4',
      roundLabel: 'Round 2 · Verification & Review',
      senderType: 'agent',
      senderName: 'Tester',
      initials: 'TS',
      avatarClass: 'bg-success/15 text-success border border-success/30 text-xs font-semibold',
      toName: 'Reviewer',
      modelName: 'qwen3-coder:30b (local)',
      content:
        'Ran cargo test api_tests::budget_reservation — 4 passed, 0 failed (exit 0). Hard cap rejection verified.',
    },
    {
      id: 'turn-5',
      senderType: 'agent',
      senderName: 'Reviewer',
      initials: 'RV',
      avatarClass: 'bg-warning/15 text-warning border border-warning/30 text-xs font-semibold',
      toName: 'Orchestrator',
      modelName: 'gemini-2.5-pro',
      content:
        'Diff conforms to Project Constitution ADR-01 and ADR-03. Ready for your approval.',
    },
    {
      id: 'turn-6',
      senderType: 'orchestrator',
      senderName: 'Orchestrator',
      initials: 'OR',
      avatarClass: 'bg-primary text-primary-foreground text-xs font-semibold',
      content: 'Approved. Mark workflow completed and release remaining reservation.',
    },
  ];
}
