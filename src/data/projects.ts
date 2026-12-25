/**
 * The eikomatrix project register.
 *
 * eikomatrix is the Eikomatrix Matrix Symbol Model — the format-free 2-D
 * matrix-symbol super-model. A Matrix holds the module grid (width, height
 * and the row-major dark/light module buffer) and the quiet zone; the
 * ToMatrix and FromMatrix projection traits connect a symbology to it, and
 * every projection carries the shared LossReport.
 *
 * eikomatrix-qr is the format model: the QR Code (ISO/IEC 18004, including
 * Micro QR Code) and rMQR (ISO/IEC 23941) encoder and decoder, published on
 * crates.io from the eikomatrix/eikomatrix-qr repository. The runtime
 * bindings wrap that engine for Ruby, Python and TypeScript, and the
 * eikomatrix command validates matrix-symbol files.
 *
 * Every entry here describes a real repository in the eikomatrix
 * organization. Registry links are only present for packages that are
 * actually published.
 */

export type Role = 'super-model' | 'format-model' | 'binding' | 'command';

/** The matrix-symbol syntaxes the program works with. */
export type Format = 'QR' | 'Micro QR' | 'rMQR';

/**
 * How the project ships its executable code: `pure` runs anywhere its language
 * runtime runs, `hybrid` has an optional compiled backend, `native` ships a
 * compiled component as per-platform packages.
 */
export type Packaging = 'pure' | 'hybrid' | 'native';

export type Language = 'rust' | 'ruby' | 'python' | 'typescript';

export interface RoleMeta {
  label: string;
  token: 'super' | 'format' | 'binding' | 'command';
  description: string;
}

export const ROLE_ORDER: Role[] = ['super-model', 'format-model', 'binding', 'command'];

export const ROLE_META: Record<Role, RoleMeta> = {
  'super-model': {
    label: 'Super-model',
    token: 'super',
    description:
      'The format-free 2-D matrix-symbol super-model — eikomatrix: the Matrix module grid and its quiet zone, the ToMatrix and FromMatrix projection traits, and the shared LossReport. Every symbology projects into it.',
  },
  'format-model': {
    label: 'Format model',
    token: 'format',
    description:
      'The QR Code (ISO/IEC 18004) and rMQR (ISO/IEC 23941) format model: the encoder and decoder that projects its QrMatrix into the super-model through the traits.',
  },
  binding: {
    label: 'Bindings',
    token: 'binding',
    description:
      'Language bindings that deliver the eikomatrix-qr encoder and decoder to another runtime through a native extension — the same Rust engine wrapped for Ruby, Python and TypeScript.',
  },
  command: {
    label: 'Command',
    token: 'command',
    description:
      'The eikomatrix command: validates matrix-symbol files and reports each decoded symbol, as text or as JSON.',
  },
};

export interface Project {
  id: string;
  name: string;
  title: string;
  tagline: string;
  description: string;
  role: Role;
  syntaxes: Format[];
  packaging: Packaging;
  github: string;
  /** The crates.io crate name, where the project is a published Rust crate. */
  crate?: string;
  /** The RubyGems gem name, where the project is a published Ruby gem. */
  gem?: string;
  /** The npm package name, where the project is a published npm package. */
  npm?: string;
  /** The PyPI project name, where the project is a published Python package. */
  pypi?: string;
  status: 'released' | 'in-build';
  language: Language;
  featured: boolean;
  order: number;
}

export const PROJECTS: Project[] = [
  {
    id: 'eikomatrix',
    name: 'eikomatrix',
    title: 'eikomatrix',
    tagline: 'The matrix-symbol super-model: the Eikomatrix Matrix Symbol Model.',
    description:
      'The format-free 2-D matrix-symbol super-model: a Matrix holding the module grid — width, height and the row-major dark/light module buffer — and the quiet zone, the light border in modules that projections apply around the grid. It defines the ToMatrix and FromMatrix projection traits and the shared LossReport, declares no symbology concepts, and performs no I/O. Published on crates.io at 0.1.1.',
    role: 'super-model',
    syntaxes: ['QR', 'Micro QR', 'rMQR'],
    packaging: 'native',
    github: 'https://github.com/eikomatrix/eikomatrix',
    crate: 'eikomatrix',
    status: 'released',
    language: 'rust',
    featured: true,
    order: 1,
  },
  {
    id: 'eikomatrix-qr',
    name: 'eikomatrix-qr',
    title: 'eikomatrix-qr',
    tagline: 'The QR Code and rMQR format model: encoder and decoder.',
    description:
      'The QR Code (ISO/IEC 18004, including Micro QR Code) and rMQR (ISO/IEC 23941) format model: encoder and decoder — mode/segment encoding (Numeric, Alphanumeric, Byte, Kanji, Hanzi), ECI, FNC1, Structured Append, error correction, mask selection, Micro QR M1–M4, rMQR, an explicit QrMatrix model, a model-level decoder, SVG and PNG projections routed through eikogram and eikopixel, and the eikomatrix projection (ToMatrix and FromMatrix for QrMatrix). Published on crates.io at 0.1.2.',
    role: 'format-model',
    syntaxes: ['QR', 'Micro QR', 'rMQR'],
    packaging: 'native',
    github: 'https://github.com/eikomatrix/eikomatrix-qr',
    crate: 'eikomatrix-qr',
    status: 'released',
    language: 'rust',
    featured: true,
    order: 2,
  },
  {
    id: 'eikomatrix-qr-ruby',
    name: 'eikomatrix-qr-ruby',
    title: 'eikomatrix-qr (Ruby)',
    tagline: 'The Ruby binding for the eikomatrix-qr encoder and decoder.',
    description:
      'The Ruby binding for eikomatrix-qr, built with Magnus: Eikomatrix::Qr.make encodes text as a QR Code, Micro QR Code or rMQR symbol, exposes the module grid, and projects the symbol to SVG and PNG. Published on RubyGems as eikomatrix-qr 0.1.7.',
    role: 'binding',
    syntaxes: ['QR', 'Micro QR', 'rMQR'],
    packaging: 'native',
    github: 'https://github.com/eikomatrix/eikomatrix-qr-ruby',
    gem: 'eikomatrix-qr',
    status: 'released',
    language: 'ruby',
    featured: false,
    order: 3,
  },
  {
    id: 'eikomatrix-qr-py',
    name: 'eikomatrix-qr-py',
    title: 'eikomatrix-qr (Python)',
    tagline: 'The Python binding for the eikomatrix-qr encoder and decoder.',
    description:
      'The Python binding for eikomatrix-qr, built with PyO3 and maturin: eikomatrix_qr.make encodes text as a QR Code, Micro QR Code or rMQR symbol, exposes the module grid, and projects the symbol to SVG and PNG. Published on PyPI as eikomatrix-qr 0.1.0.',
    role: 'binding',
    syntaxes: ['QR', 'Micro QR', 'rMQR'],
    packaging: 'native',
    github: 'https://github.com/eikomatrix/eikomatrix-qr-py',
    pypi: 'eikomatrix-qr',
    status: 'released',
    language: 'python',
    featured: false,
    order: 4,
  },
  {
    id: 'eikomatrix-qr-ts',
    name: 'eikomatrix-qr-ts',
    title: '@eikomatrix/qr',
    tagline: 'The TypeScript binding for the eikomatrix-qr encoder and decoder.',
    description:
      'The TypeScript binding for eikomatrix-qr, built with wasm-bindgen: make, makeMicro, makeRmqr and makeStructured encode text as QR Code, Micro QR Code and rMQR symbols, expose the module grid, and project the symbol to SVG and PNG. Published on npm as @eikomatrix/qr 0.1.0.',
    role: 'binding',
    syntaxes: ['QR', 'Micro QR', 'rMQR'],
    packaging: 'native',
    github: 'https://github.com/eikomatrix/eikomatrix-qr-ts',
    npm: '@eikomatrix/qr',
    status: 'released',
    language: 'typescript',
    featured: false,
    order: 5,
  },
  {
    id: 'eikomatrix-ruby',
    name: 'eikomatrix-ruby',
    title: 'eikomatrix (command)',
    tagline: 'The eikomatrix command: validate matrix-symbol files.',
    description:
      'The eikomatrix command and the Ruby binding of the super-model: eikomatrix validate FILE... decodes a module-grid text file or a PNG projection and reports whether it is a valid QR Code, Micro QR Code or rMQR symbol, as text or as JSON. Published on RubyGems as eikomatrix 0.1.0.',
    role: 'command',
    syntaxes: ['QR', 'Micro QR', 'rMQR'],
    packaging: 'native',
    github: 'https://github.com/eikomatrix/eikomatrix-ruby',
    gem: 'eikomatrix',
    status: 'released',
    language: 'ruby',
    featured: true,
    order: 6,
  },
];

export const byRole = (role: Role): Project[] =>
  PROJECTS.filter((p) => p.role === role).sort((a, b) => a.order - b.order);

export const presentRoles = (): { role: Role; meta: RoleMeta }[] =>
  ROLE_ORDER.filter((role) => PROJECTS.some((p) => p.role === role)).map(
    (role) => ({ role, meta: ROLE_META[role] })
  );
