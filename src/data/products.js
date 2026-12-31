export const PRODUCT_CATEGORIES = [
  { id: 'all', name: 'All Products', related: [] },
  { id: 'plug-gauges', name: 'Plain Plug Gauges', related: ['ring-gauges', 'pin-gauges', 'masters'] },
  { id: 'ring-gauges', name: 'Plain Ring Gauges', related: ['plug-gauges', 'snap-gauges', 'masters'] },
  { id: 'thread-gauges', name: 'Thread Gauges', related: ['plug-gauges', 'ring-gauges', 'snap-gauges'] },
  { id: 'snap-gauges', name: 'Snap Gauges', related: ['ring-gauges', 'masters', 'slip-gauges'] },
  { id: 'pin-gauges', name: 'Measuring Pins', related: ['plug-gauges', 'slip-gauges', 'masters'] },
  { id: 'slip-gauges', name: 'Slip Gauges', related: ['masters', 'pin-gauges', 'snap-gauges'] },
  { id: 'masters', name: 'OD Masters & Rings', related: ['ring-gauges', 'plug-gauges', 'slip-gauges'] }
];

export const PRODUCTS = [
  {
    id: 'plain-plug-gauge',
    name: 'Plain Plug Gauges',
    category: 'plug-gauges',
    shortDesc: 'Double ended and single ended cylindrical limit gauges for high precision bore inspection and hole sizing.',
    image: './images/plain_plug_gauges.webp',
    alt: 'Jupiter Gauges plain plug gauges set with black hexagonal GO and NO-GO handles',
    width: 960,
    height: 1280
  },
  {
    id: 'plain-ring-gauge',
    name: 'Plain Ring Gauges',
    category: 'ring-gauges',
    shortDesc: 'Precision cylindrical ring gauges for inspecting external shaft diameters and calibrating comparative instruments.',
    image: './images/plain_ring_gauges.webp',
    alt: 'Jupiter Gauges plain ring gauges with knurled outer grip for external diameter inspection',
    width: 960,
    height: 1280
  },
  {
    id: 'thread-plug-ring-gauge',
    name: 'Thread Gauges',
    category: 'thread-gauges',
    shortDesc: 'Comprehensive GO and NO-GO screw thread gauges for Metric, UNC, UNF, BSP, and NPT thread profiles.',
    image: './images/thread_gauges.webp',
    alt: 'Jupiter Gauges double-ended M40 x 3-6H GO and NOT GO screw thread plug gauge',
    width: 960,
    height: 960
  },
  {
    id: 'snap-gauge',
    name: 'Snap Gauges',
    category: 'snap-gauges',
    shortDesc: 'Rapid GO / NO-GO caliper limit gauges with carbide measuring anvils for external diameter check on machine.',
    image: './images/snap_gauges.webp',
    alt: 'Jupiter Gauges black GO and NOGO snap gauge for external diameter checking',
    width: 960,
    height: 720
  },
  {
    id: 'pin-gauge-set',
    name: 'Measuring Pins & Pin Gauge Sets',
    category: 'pin-gauges',
    shortDesc: 'Micro-finished cylindrical measuring pins in individual sizes and graduated box sets for precision hole inspection.',
    image: './images/pin_gauges.webp',
    alt: 'Precision cylindrical measuring pins and pin gauge set for hole inspection',
    width: 960,
    height: 717
  },
  {
    id: 'slip-gauge-set',
    name: 'Slip Gauges',
    category: 'slip-gauges',
    shortDesc: 'Master length standards with mirror optical wringing finish for toolroom calibration and CMM reference.',
    image: './images/slip_gauges.webp',
    alt: 'Jupiter Gauges slip gauge length standard block for precision dimensional checking',
    width: 960,
    height: 1280
  },
  {
    id: 'od-master-setting-disc',
    name: 'OD Masters',
    category: 'masters',
    shortDesc: 'Cylindrical outer diameter setting masters for calibrating comparative external measuring instruments.',
    image: './images/od_master.webp',
    alt: 'Jupiter Gauges cylindrical OD master setting disc for calibrating external instruments',
    width: 960,
    height: 545
  },
  {
    id: 'master-setting-ring',
    name: 'Master Setting Rings',
    category: 'masters',
    shortDesc: 'Master internal bore reference rings for zeroing pneumatic bore gauges, air plugs, and three-point micrometers.',
    image: './images/master_setting_rings.webp',
    alt: 'Jupiter Gauges master setting rings for bore gauge calibration and zeroing',
    width: 960,
    height: 960
  }
];

export const TECHNICAL_STANDARDS = [
  { standard: 'IS:3455', title: 'Indian Standard', desc: 'Gauging of cylindrical workpieces and tolerances for plain limit gauges' },
  { standard: 'ISO 1502', title: 'International Standard', desc: 'ISO general purpose metric screw threads — Gauges and gauging' },
  { standard: 'DIN 2245', title: 'German Standard', desc: 'Plain limit plug gauges for workpieces from 1 mm to 40 mm' },
  { standard: 'DIN 2250', title: 'German Standard', desc: 'Go and No-Go plain ring gauges and setting rings from 1 mm to 315 mm' },
  { standard: 'ISO 3650', title: 'Gauge Blocks', desc: 'Geometrical product specifications (GPS) — Length standards — Gauge blocks' },
  { standard: 'ASME B1.2', title: 'American Standard', desc: 'Gauges and gauging for Unified Inch Screw Threads' }
];
