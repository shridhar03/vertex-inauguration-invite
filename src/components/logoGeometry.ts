/**
 * Exact Vertex "V" emblem geometry, traced from the official logo artwork
 * (1600×1600 master, emblem spans x 536–1064, y 436–903) and shifted to a
 * 528×467 viewBox. The emblem is mirror-symmetric around x = 264.
 */
export const LOGO_VIEWBOX = '0 0 528 467';

/** Navy left wing: outer tip → inner notch → centre seam → bottom vertex */
export const NAVY_WING = '0,0 164,72 264,254 264,467';
/** Gold right wing (mirror of the navy wing) */
export const GOLD_WING = '528,0 364,72 264,254 264,467';
/** Fold line on the gold wing (tip → centre seam) that splits its two facets */
export const GOLD_FOLD = 'M528 0 L264 254';
/** Upper (lighter) facet of the gold wing */
export const GOLD_UPPER_FACET = '528,0 364,72 264,254';

/** Brand colours sampled from the logo artwork */
export const LOGO_COLORS = {
  navy: '#0D1427',
  wordmarkNavy: '#0F152B',
  gold: '#CEAD48',
  goldDeep: '#B98B36',
  goldLight: '#F3D97A',
  goldMid: '#D1AE50',
} as const;

/** Bottom vertex point (where the two wings meet) */
export const VERTEX_POINT = { x: 264, y: 467 } as const;
