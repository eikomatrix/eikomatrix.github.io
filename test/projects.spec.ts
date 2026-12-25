import { describe, expect, it } from 'vitest';
import { PROJECTS, ROLE_META, ROLE_ORDER, presentRoles, byRole } from '../src/data/projects';

describe('project register', () => {
  it('has unique ids and names', () => {
    const ids = PROJECTS.map((p) => p.id);
    const names = PROJECTS.map((p) => p.name);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(names).size).toBe(names.length);
  });

  it('every github link points at a repository in the eikomatrix org', () => {
    for (const p of PROJECTS) {
      expect(p.github).toMatch(/^https:\/\/github\.com\/eikomatrix\/[\w.-]+$/);
    }
  });

  it('every package name is structurally valid for its registry', () => {
    for (const p of PROJECTS) {
      if (p.crate) expect(p.crate, `${p.name} crate name`).toMatch(/^[a-z][a-z0-9-]*$/);
      if (p.gem) expect(p.gem, `${p.name} gem name`).toMatch(/^[a-z][a-z0-9-]*$/);
      if (p.npm)
        expect(p.npm, `${p.name} npm name`).toMatch(/^(?:@[a-z0-9-]+\/)?[a-z][a-z0-9.-]*$/);
      if (p.pypi) expect(p.pypi, `${p.name} pypi name`).toMatch(/^[a-z][a-z0-9-]*$/);
    }
  });

  it('every released project declares at least one published package, and an in-build one claims none', () => {
    for (const p of PROJECTS) {
      const published = [p.crate, p.gem, p.npm, p.pypi].filter(Boolean);
      if (p.status === 'released') {
        expect(published.length, `${p.name} is released but declares no package`).toBeGreaterThan(0);
      }
      if (p.status === 'in-build') {
        expect(published.length, `${p.name} is in build and must not claim a published package`).toBe(0);
      }
    }
  });

  it('eikomatrix is registered as the matrix-symbol super-model, published on crates.io', () => {
    const entry = PROJECTS.find((p) => p.name === 'eikomatrix');
    expect(entry, 'eikomatrix missing from the register').toBeDefined();
    expect(entry?.role).toBe('super-model');
    expect(entry?.crate).toBe('eikomatrix');
    expect(entry?.status).toBe('released');
    expect(entry?.language).toBe('rust');
    expect(entry?.github).toBe('https://github.com/eikomatrix/eikomatrix');
    expect(entry?.syntaxes).toEqual(['QR', 'Micro QR', 'rMQR']);
  });

  it('eikomatrix-qr is the QR Code and rMQR format model, published on crates.io', () => {
    const entry = PROJECTS.find((p) => p.name === 'eikomatrix-qr');
    expect(entry, 'eikomatrix-qr missing from the register').toBeDefined();
    expect(entry?.role).toBe('format-model');
    expect(entry?.crate).toBe('eikomatrix-qr');
    expect(entry?.status).toBe('released');
    expect(entry?.language).toBe('rust');
    expect(entry?.github).toBe('https://github.com/eikomatrix/eikomatrix-qr');
    expect(entry?.syntaxes).toEqual(['QR', 'Micro QR', 'rMQR']);
  });

  it('the three runtime bindings carry the same engine to Ruby, Python and TypeScript', () => {
    const expected: Record<
      string,
      { gem?: string; pypi?: string; npm?: string; language: string }
    > = {
      'eikomatrix-qr-ruby': { gem: 'eikomatrix-qr', language: 'ruby' },
      'eikomatrix-qr-py': { pypi: 'eikomatrix-qr', language: 'python' },
      'eikomatrix-qr-ts': { npm: '@eikomatrix/qr', language: 'typescript' },
    };
    for (const [name, spec] of Object.entries(expected)) {
      const entry = PROJECTS.find((p) => p.name === name);
      expect(entry, `${name} missing from the register`).toBeDefined();
      expect(entry?.role).toBe('binding');
      expect(entry?.status).toBe('released');
      expect(entry?.language).toBe(spec.language);
      expect(entry?.gem).toBe(spec.gem);
      expect(entry?.pypi).toBe(spec.pypi);
      expect(entry?.npm).toBe(spec.npm);
    }
    expect(byRole('binding').length).toBe(3);
  });

  it('eikomatrix-ruby is the command, published as the eikomatrix gem', () => {
    const entry = PROJECTS.find((p) => p.name === 'eikomatrix-ruby');
    expect(entry, 'eikomatrix-ruby missing from the register').toBeDefined();
    expect(entry?.role).toBe('command');
    expect(entry?.gem).toBe('eikomatrix');
    expect(entry?.status).toBe('released');
    expect(entry?.github).toBe('https://github.com/eikomatrix/eikomatrix-ruby');
  });

  it('roles are defined, ordered, and MECE', () => {
    for (const p of PROJECTS) {
      expect(ROLE_ORDER).toContain(p.role);
      expect(ROLE_META[p.role]).toBeDefined();
    }
    // collectively exhaustive: every role in ROLE_ORDER has at least one project
    for (const role of ROLE_ORDER) {
      expect(byRole(role).length, `role ${role} has no projects`).toBeGreaterThan(0);
    }
    // mutually exclusive: the role groups partition the register
    const total = ROLE_ORDER.reduce((sum, role) => sum + byRole(role).length, 0);
    expect(total).toBe(PROJECTS.length);
  });

  it('presentRoles covers exactly the roles that have projects', () => {
    const present = presentRoles().map((r) => r.role);
    expect(present).toEqual(ROLE_ORDER);
  });
});
