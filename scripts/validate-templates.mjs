#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const repoRoot = process.cwd();
const featuresDir = path.join(repoRoot, 'src/app/features');
const sharedDir = path.join(repoRoot, 'src/app/shared');
const appRootFile = path.join(repoRoot, 'src/app/app.ts');

const FORBIDDEN_RAW_TAGS = [
  'div', 'span', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'button', 'input', 'textarea', 'select', 'option', 'label',
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
  'section', 'header', 'footer', 'main', 'nav', 'aside', 'article',
  'ul', 'ol', 'li', 'a', 'hr', 'code', 'pre', 'blockquote', 'svg'
];

const ALLOWED_KOBO_ATTRS = /\b(k-button|k-input|k-textarea|k-native-select|k-label|k-badge|k-table|k-thead|k-tbody|k-tr|k-th|k-td|k-h1|k-h2|k-h3|k-h4|k-p|k-lead|k-large|k-small|k-muted|k-code|k-blockquote|k-list|k-separator|k-skeleton|k-kbd|k-command-item|k-dialog-close|k-breadcrumb-link|k-pagination-link|k-pagination-prev|k-pagination-next|k-toggle-group-item|kSidebarMenuButton|kSidebarMenuSubButton|kToggle)\b/;

const HARDCODED_COLOR_REGEX = /(?:bg|text|border|ring)-\[#[0-9a-fA-F]{3,8}\]|dark:(?:bg|text|border)-/;

const NATIVE_ALERT_REGEX = /(?<![.\w])(?:window\.)?(?:alert|confirm|prompt)\s*\((?!\s*\)\s*(?::|\{))/;

const CHART_OR_TREND_MARKER = /<(?:k-bar-chart|k-line-chart|k-area-chart|k-pie-chart|k-chart-container|nm-stat-card)\b/;

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.name.endsWith('.ts') || entry.name.endsWith('.html') ? [full] : [];
  });
}

function extractTemplates(filePath, content) {
  if (filePath.endsWith('.html')) return [content];
  const templates = [];
  const regex = /template\s*:\s*`([\s\S]*?)`/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    templates.push(match[1]);
  }
  return templates;
}

function checkCards(rel, tpl, violations) {
  if (/<k-card-description(?:\s|>|$)/.test(tpl)) {
    violations.push(`${rel}: Forbidden <k-card-description> (heading + subheading pattern is disallowed)`);
  }
  if (/<nm-page-header(?:\s|>)[^>]*\bsubtitle=/.test(tpl)) {
    violations.push(`${rel}: Forbidden subtitle on <nm-page-header> (heading + subheading pattern is disallowed)`);
  }
  if (/<nm-section(?:\s|>)[^>]*\bdescription=/.test(tpl)) {
    violations.push(`${rel}: Forbidden description on <nm-section> (heading + subheading pattern is disallowed)`);
  }

  const cardOpenRegex = /<k-card(?:\s[^>]*|\/)?>/g;
  const cardCloseRegex = /<\/k-card>/g;
  const events = [];
  let m;
  while ((m = cardOpenRegex.exec(tpl)) !== null) {
    events.push({ type: 'open', index: m.index, end: m.index + m[0].length });
  }
  while ((m = cardCloseRegex.exec(tpl)) !== null) {
    events.push({ type: 'close', index: m.index, end: m.index + m[0].length });
  }
  events.sort((a, b) => a.index - b.index);

  const stack = [];
  for (const ev of events) {
    if (ev.type === 'open') {
      if (stack.length > 0) {
        violations.push(`${rel}: Nested <k-card> inside <k-card> is forbidden`);
      }
      stack.push(ev);
    } else if (stack.length > 0) {
      const opener = stack.pop();
      if (stack.length === 0) {
        const inner = tpl.slice(opener.end, ev.index);
        if (!CHART_OR_TREND_MARKER.test(inner)) {
          violations.push(`${rel}: <k-card> may only be used for trends (<nm-stat-card>) or charts (<k-*-chart>); use <k-data-table> or <nm-surface> instead`);
        }
      }
    }
  }
}

const featureFiles = walk(featuresDir);
if (fs.existsSync(appRootFile)) {
  featureFiles.push(appRootFile);
}
const sharedFiles = walk(sharedDir);
const violations = [];

for (const file of featureFiles) {
  const content = fs.readFileSync(file, 'utf-8');
  const rel = path.relative(repoRoot, file);

  if (file.endsWith('.component.ts') || file.endsWith('.page.ts') || file.endsWith('app.ts')) {
    if (!content.includes('ChangeDetectionStrategy.OnPush')) {
      violations.push(`${rel}: Missing ChangeDetectionStrategy.OnPush`);
    }
    if (/\*ngIf|\*ngFor/.test(content)) {
      violations.push(`${rel}: Legacy *ngIf/*ngFor detected; use @if/@for`);
    }
  }

  if (NATIVE_ALERT_REGEX.test(content)) {
    violations.push(`${rel}: Native browser alert()/confirm()/prompt() detected; use KAlertDialogService or KDialogService`);
  }

  for (const tpl of extractTemplates(file, content)) {
    if (HARDCODED_COLOR_REGEX.test(tpl)) {
      violations.push(`${rel}: Hardcoded color or manual dark: override detected in template`);
    }

    const tagRegex = /<([a-zA-Z0-9-]+)([^>]*)>/g;
    let m;
    while ((m = tagRegex.exec(tpl)) !== null) {
      const tag = m[1].toLowerCase();
      const attrs = m[2];
      if (FORBIDDEN_RAW_TAGS.includes(tag) && !ALLOWED_KOBO_ATTRS.test(attrs)) {
        violations.push(`${rel}: Native HTML <${tag}> used without Kobo UI directive; use nm-* or k-* abstraction`);
      }
    }

    checkCards(rel, tpl, violations);
  }
}

for (const file of sharedFiles) {
  const content = fs.readFileSync(file, 'utf-8');
  const rel = path.relative(repoRoot, file);
  if (NATIVE_ALERT_REGEX.test(content)) {
    violations.push(`${rel}: Native browser alert()/confirm()/prompt() detected; use KAlertDialogService or KDialogService`);
  }
  for (const tpl of extractTemplates(file, content)) {
    if (HARDCODED_COLOR_REGEX.test(tpl)) {
      violations.push(`${rel}: Hardcoded color or manual dark: override detected in shared template`);
    }
    checkCards(rel, tpl, violations);
  }
}

if (violations.length > 0) {
  console.error('❌ Niyomodo landing-site template validation failed:\n');
  for (const v of violations) {
    console.error(`  - ${v}`);
  }
  process.exit(1);
}

console.log(`✔ Validated ${featureFiles.length} feature/root files and ${sharedFiles.length} shared files with 0 violations.`);
