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
  payload: 'https://eikomatrix.github.io/',
  version: 3,
  errorLevel: 'M',
  mask: 0,
  quietZone: 4,
  width: 29,
  height: 29,
  rows: [
    '11111110010000100111001111111',
    '10000010100101000101001000001',
    '10111010010010010010001011101',
    '10111010011101001011101011101',
    '10111010110001001001001011101',
    '10000010010100111111101000001',
    '11111110101010101010101111111',
    '00000000010000010111000000000',
    '10101010000110001101100010010',
    '01000000110101011100111001001',
    '10000011001000111110010100111',
    '01010001011111101100100010010',
    '11101010001000110110111001011',
    '11001001110010110000111001001',
    '10100110000111000100101101011',
    '01011000100100010100100111010',
    '01000010011000001101111001011',
    '00010000010001011000001001101',
    '10001010100100111010111110011',
    '01110000100101101111010111010',
    '10011111001110110101111110000',
    '00000000101000110000100010111',
    '11111110001011000101101011011',
    '10000010001100010110100011000',
    '10111010111000001110111110010',
    '10111010011101011000000110100',
    '10111010110110111100010111001',
    '10000010000110101111110000010',
    '11111110111111111011100110011',
  ],
};
