import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { KToaster } from 'kobo-ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, KToaster],
  template: `
    <router-outlet />
    <k-toaster />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class App {}
