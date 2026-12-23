import { Injectable, inject } from '@angular/core';
import { KToastService } from 'kobo-ui';

const STUDIO_CLONE_COMMAND = 'git clone https://github.com/heyhayann/niyomodo-studio.git';

@Injectable({
  providedIn: 'root',
})
export class StudioActionsService {
  private readonly toast = inject(KToastService);

  /** Copies the Niyomodo Studio git clone command and confirms via toast. */
  copyCloneCommand(): void {
    navigator.clipboard?.writeText(STUDIO_CLONE_COMMAND).catch(() => {});
    this.toast.show({
      title: 'Clone command copied',
      description: STUDIO_CLONE_COMMAND,
      variant: 'default',
      duration: 3000,
    });
  }
}
