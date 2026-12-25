/**
 * The site symbol — a QR Code for this site's own address, produced by the
 * published @eikomatrix/qr package (eikomatrix-qr, the ISO/IEC 18004 QR Code
 * encoder).
 *
 * The matrix is stored as row strings of `1` (dark) and `0` (light) so the
 * hero can draw it module by module. It is a real symbol, not an
 * illustration: `payload` is the string encoded in `rows`, and the
 * version, error-correction level, mask and quiet zone are the encoder's
 * own resolution of that payload.
 */
export interface SiteSymbol {
  payload: string;
  version: number;
  errorLevel: 'L' | 'M' | 'Q' | 'H';
  mask: number;
  quietZone: number;
  width: number;
  height: number;
  rows: string[];
}

export const SITE_SYMBOL: SiteSymbol = {
  payload: 'https://www.eikomatrix.org/',
  version: 3,
  errorLevel: 'M',
  mask: 5,
  quietZone: 4,
  width: 29,
  height: 29,
  rows: [
    '11111110001001110010101111111',
    '10000010101110010100001000001',
    '10111010101100101010001011101',
    '10111010111100110101001011101',
    '10111010001111110111101011101',
    '10000010001111101100101000001',
    '11111110101010101010101111111',
    '00000000101111000000000000000',
    '10000010101110110101011001110',
    '00000100110010100001000110110',
    '01001110001100000110000000000',
    '01101001000000111011010101000',
    '00000011101011100001001100001',
    '00111000011111100011101010011',
    '11010110001101111100011101100',
    '10000101101001101000011110101',
    '01010110010110110110100101100',
    '10000001001000001111101110111',
    '11010011100101101001010001001',
    '10001000101100111000011110000',
    '10011110110010001010111110111',
    '00000000111111001110100011000',
    '11111110010011111101101011100',
    '10000010000001000111100010011',
    '10111010010111011101111111010',
    '10111010010101001011010101110',
    '10111010011110000011111111110',
    '10000010001011010000010101101',
    '11111110100111001011001111100',
  ],
};
