import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { PROJECTS, type Format } from '../src/data/projects';
import { SITE_SYMBOL } from '../src/data/site-symbol';

describe('site sanity', () => {
  it('the featured grid is drawn from the register', () => {
    const featured = PROJECTS.filter((p) => p.featured);
    expect(featured.length).toBeGreaterThan(0);
    for (const p of featured) {
      expect(PROJECTS, `${p.name} is not in the register`).toContain(p);
    }
  });

  it('every project link uses https', () => {
    for (const p of PROJECTS) {
      expect(p.github.startsWith('https://')).toBe(true);
    }
  });

  it('the register includes the core projects the thesis needs', () => {
    // the thesis requires the matrix-symbol super-model, its format model and the command
    const names = PROJECTS.map((p) => p.name);
    for (const required of ['eikomatrix', 'eikomatrix-qr', 'eikomatrix-ruby']) {
      expect(names, `${required} missing from the register`).toContain(required);
    }
  });

  it('the super-model is registered as released and the format model as a released implementor', () => {
    const superModel = PROJECTS.find((x) => x.name === 'eikomatrix');
    expect(superModel, 'eikomatrix missing').toBeDefined();
    expect(superModel?.role).toBe('super-model');
    expect(superModel?.status).toBe('released');
    expect(superModel?.crate).toBe('eikomatrix');

    const formatModel = PROJECTS.find((x) => x.name === 'eikomatrix-qr');
    expect(formatModel, 'eikomatrix-qr missing').toBeDefined();
    expect(formatModel?.role).toBe('format-model');
    expect(formatModel?.status).toBe('released');
    expect(formatModel?.crate).toBe('eikomatrix-qr');
  });

  it('every project declares syntaxes from the format vocabulary and a valid packaging', () => {
    const vocabulary = new Set(['QR', 'Micro QR', 'rMQR']);
    for (const p of PROJECTS) {
      for (const f of p.syntaxes) {
        expect(vocabulary.has(f), `${p.name} declares unknown format ${f}`).toBe(true);
      }
      expect(['pure', 'hybrid', 'native'], `${p.name} packaging`).toContain(p.packaging);
    }
  });

  it('the core syntaxes are each provided by at least one project', () => {
    const core: Format[] = ['QR', 'Micro QR', 'rMQR'];
    for (const f of core) {
      expect(
        PROJECTS.some((p) => p.syntaxes.includes(f)),
        `${f} is provided by no project`
      ).toBe(true);
    }
  });

  it('every core syntax has a format-model implementor', () => {
    for (const f of ['QR', 'Micro QR', 'rMQR'] as Format[]) {
      expect(
        PROJECTS.some((p) => p.role === 'format-model' && p.syntaxes.includes(f)),
        `${f} has no format-model provider`
      ).toBe(true);
    }
  });

  it('every project link is structurally valid', () => {
    const github = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/;
    const crate = /^[a-z][a-z0-9-]*$/;
    const gem = /^[a-z][a-z0-9-]*$/;
    const npm = /^(?:@[a-z0-9-]+\/)?[a-z][a-z0-9.-]*$/;
    const pypi = /^[a-z][a-z0-9-]*$/;
    for (const p of PROJECTS) {
      expect(p.github, `${p.name} github url`).toMatch(github);
      if (p.crate) expect(p.crate, `${p.name} crate name`).toMatch(crate);
      if (p.gem) expect(p.gem, `${p.name} gem name`).toMatch(gem);
      if (p.npm) expect(p.npm, `${p.name} npm name`).toMatch(npm);
      if (p.pypi) expect(p.pypi, `${p.name} pypi name`).toMatch(pypi);
    }
  });

  it('every registry link rendered by the quickstart points at a published register package', () => {
    const source = readFileSync(new URL('../src/components/Quickstart.astro', import.meta.url), 'utf8');
    const urls = [
      ...source.matchAll(
        /https:\/\/(?:crates\.io\/crates|rubygems\.org\/gems|www\.npmjs\.com\/package|pypi\.org\/project)\/[^\s'"`)]+/g
      ),
    ].map((m) => m[0].replace(/\/$/, ''));
    expect(urls.length).toBeGreaterThan(0);

    const published = new Set<string>();
    for (const p of PROJECTS) {
      if (p.status !== 'released') continue;
      if (p.crate) published.add(`https://crates.io/crates/${p.crate}`);
      if (p.gem) published.add(`https://rubygems.org/gems/${p.gem}`);
      if (p.npm) published.add(`https://www.npmjs.com/package/${p.npm}`);
      if (p.pypi) published.add(`https://pypi.org/project/${p.pypi}`);
    }

    for (const url of urls) {
      expect(published.has(url), `${url} is not a published register package`).toBe(true);
    }
  });

  it('the site symbol is a square module grid whose rows match its extent', () => {
    expect(SITE_SYMBOL.rows.length).toBe(SITE_SYMBOL.height);
    for (const row of SITE_SYMBOL.rows) {
      expect(row.length).toBe(SITE_SYMBOL.width);
      expect(row).toMatch(/^[01]+$/);
    }
    expect(SITE_SYMBOL.payload.startsWith('https://')).toBe(true);
    expect(SITE_SYMBOL.quietZone).toBeGreaterThan(0);
  });
});
