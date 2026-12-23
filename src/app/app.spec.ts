import { TestBed } from '@angular/core/testing';
import { routes } from './app.routes';
import { ThemeService } from './core/services/theme.service';
import { cn } from './core/utils/cn';

describe('LandingSite Core', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    TestBed.configureTestingModule({});
  });

  it('toggles dark and light theme modes cleanly', () => {
    const theme = TestBed.inject(ThemeService);
    theme.setMode('dark');
    expect(theme.isDark()).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    theme.setMode('light');
    expect(theme.isDark()).toBe(false);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('merges Tailwind utility classes deterministically', () => {
    expect(cn('px-4 py-2', 'px-6')).toBe('py-2 px-6');
  });

  it('configures root landing route and fallback', () => {
    expect(routes.length).toBe(2);
    expect(routes[0].path).toBe('');
    expect(routes[1].redirectTo).toBe('');
  });
});
