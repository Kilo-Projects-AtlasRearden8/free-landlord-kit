import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const KIT = path.join(ROOT, 'kit');

const REQUIRED_FILES = [
  'README.md',
  'LICENSE',
  'idea.md',
  'kit/lease-addendum.md',
  'kit/lease-addendum.html',
  'kit/move-in-checklist.md',
  'kit/move-in-checklist.html',
  'kit/move-out-checklist.md',
  'kit/move-out-checklist.html',
  'kit/rent-ledger.md',
  'kit/rent-ledger.html',
  'kit/maintenance-log.md',
  'kit/maintenance-log.html',
  'kit/notice-templates.md',
  'kit/notice-templates.html',
];

const MARKDOWN_DOCS = [
  'kit/lease-addendum.md',
  'kit/move-in-checklist.md',
  'kit/move-out-checklist.md',
  'kit/rent-ledger.md',
  'kit/maintenance-log.md',
  'kit/notice-templates.md',
];

test('all required kit files exist', () => {
  for (const file of REQUIRED_FILES) {
    assert.ok(fs.existsSync(path.join(ROOT, file)), `missing file: ${file}`);
  }
});

test('LICENSE has the exact copyright line', () => {
  const license = fs.readFileSync(path.join(ROOT, 'LICENSE'), 'utf8');
  assert.ok(
    license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE missing exact copyright line'
  );
  assert.ok(license.includes('MIT License'), 'LICENSE missing MIT License header');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  assert.ok(/Asdale Dynamics, LLC/.test(readme), 'README missing Asdale Dynamics, LLC credit');
});

test('README has a Usage section with copy-paste commands', () => {
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  assert.ok(/^## Usage/m.test(readme), 'README missing ## Usage section');
  const usageStart = readme.search(/^## Usage/m);
  const usageSection = readme.slice(usageStart);
  const nextSection = usageSection.search(/\n## /);
  const usageText = nextSection === -1 ? usageSection : usageSection.slice(0, nextSection);
  assert.ok(/```/.test(usageText), 'Usage section has no copy-paste code block');
  assert.ok(/npm test/.test(usageText), 'Usage section missing npm test command');
});

test('no placeholder, TODO, or stub content in kit files', () => {
  const todos = ['TODO', 'FIXME', 'XXX', 'Lorem ipsum', 'TBD'];
  for (const file of REQUIRED_FILES) {
    const content = fs.readFileSync(path.join(ROOT, file), 'utf8');
    for (const token of todos) {
      assert.ok(
        !new RegExp(token, 'i').test(content),
        `${file} contains placeholder token: ${token}`
      );
    }
  }
});

test('every Markdown document has fillable blanks and required sections', () => {
  for (const file of MARKDOWN_DOCS) {
    const content = fs.readFileSync(path.join(ROOT, file), 'utf8');
    assert.ok(/\[.{3,}\]/.test(content), `${file} has no fillable blanks`);
    assert.ok(/Education only/.test(content), `${file} missing education-only notice`);
    assert.ok(/Asdale Dynamics, LLC/.test(content), `${file} missing Asdale Dynamics, LLC credit`);
  }
});

test('every HTML document is fillable with input fields', () => {
  for (const file of MARKDOWN_DOCS) {
    const base = file.replace(/\.md$/, '.html');
    const html = fs.readFileSync(path.join(ROOT, base), 'utf8');
    assert.ok(/<html[\s>]/i.test(html), `${base} is not valid HTML`);
    assert.ok(/<input /.test(html), `${base} has no fillable input fields`);
    assert.ok(/Asdale Dynamics, LLC/.test(html), `${base} missing Asdale Dynamics, LLC credit`);
    const inputCount = (html.match(/<input /gi) || []).length;
    assert.ok(inputCount >= 5, `${base} has too few input fields (${inputCount})`);
  }
});

test('README local links resolve to existing files', () => {
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  const links = [...readme.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
  const relativeLinks = links.filter((l) => !l.startsWith('http') && !l.startsWith('#'));
  assert.ok(relativeLinks.length > 0, 'README has no local links');
  for (const link of relativeLinks) {
    const target = path.join(ROOT, link);
    assert.ok(fs.existsSync(target), `README local link does not resolve: ${link}`);
  }
});
