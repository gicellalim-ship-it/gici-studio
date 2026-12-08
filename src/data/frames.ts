export type SlotShape = 'rect' | 'ellipse';
export type PhotoSlot = { x: number; y: number; width: number; height: number; shape: SlotShape; position?: number };
export type FrameConfig = { id: string; name: string; image: string; photos: number; slots: PhotoSlot[] };

const rect = (x: number, y: number, width: number, height: number): PhotoSlot => ({ x, y, width, height, shape: 'rect' });
const oval = (x: number, y: number, width: number, height: number): PhotoSlot => ({ x, y, width, height, shape: 'ellipse' });

// Slots are stored in each original artwork's 591 × 1772 coordinate system.
// Toggle the in-app calibration panel to inspect and fine tune them without changing renderer logic.
export const FRAMES: FrameConfig[] = [
  { id: '01', name: 'Merry ribbon', image: '/assets/frames/Frame_01_3photos.png', photos: 3, slots: [rect(134, 221, 316, 337), rect(134, 661, 316, 337), rect(134, 1100, 316, 336)] },
  { id: '02', name: "It’s Gici’s day", image: '/assets/frames/Frame_02_3photos.png', photos: 3, slots: [oval(48, 82, 498, 385), oval(48, 505, 498, 385), oval(48, 925, 498, 385)] },
  { id: '03', name: 'Birthday house', image: '/assets/frames/Frame_03_3photos.png', photos: 3, slots: [rect(75, 348, 433, 384), rect(118, 744, 433, 385), rect(47, 1140, 441, 388)] },
  { id: '04', name: 'I love Gici', image: '/assets/frames/Frame_04_3photos.png', photos: 3, slots: [rect(56, 462, 499, 387), rect(56, 890, 499, 387), rect(56, 1310, 499, 387)] },
  { id: '05', name: 'Polka baby', image: '/assets/frames/Frame_05_4photos.png', photos: 4, slots: [rect(132, 108, 327, 376), rect(132, 502, 327, 374), rect(132, 896, 327, 374), rect(132, 1291, 327, 374)] },
  { id: '06', name: 'Midnight birthday', image: '/assets/frames/Frame_06_4photos.png', photos: 4, slots: [rect(143, 155, 305, 351), rect(143, 526, 305, 351), rect(143, 896, 305, 350), rect(143, 1266, 305, 350)] },
  { id: '07', name: 'Chocolate dots', image: '/assets/frames/Frame_07_4photos.png', photos: 4, slots: [rect(132, 108, 327, 374), rect(132, 502, 327, 374), rect(132, 896, 327, 374), rect(132, 1290, 327, 374)] },
];

// Each rectangle is measured from the transparent opening of its own PNG.
// A two-pixel bleed beneath the overlay covers antialiased boundary pixels.
export const SATU_MEJA_FRAMES: FrameConfig[] = [
  { id: 'satu-2-3', name: 'Club dots', image: '/assets/frames/satu-meja-club/2-3.png', photos: 3, slots: [rect(57, 155, 477, 486), rect(57, 664, 477, 486), rect(57, 1171, 477, 485)] },
  { id: 'satu-3-3', name: 'Club 03', image: '/assets/frames/satu-meja-club/3-3.png', photos: 3, slots: [rect(57, 120, 476, 395), rect(57, 532, 476, 395), rect(57, 943, 476, 395)] },
  { id: 'satu-4-2', name: 'Club 04', image: '/assets/frames/satu-meja-club/4-2.png', photos: 3, slots: [rect(57, 119, 477, 396), rect(57, 532, 477, 395), rect(57, 943, 477, 396)] },
  { id: 'satu-5-3', name: 'A Very Merry Art Date', image: '/assets/frames/satu-meja-club/5-3.png', photos: 3, slots: [rect(57, 120, 476, 395), rect(57, 532, 476, 395), rect(57, 943, 476, 395)] },
  { id: 'satu-6-3', name: 'Club 06', image: '/assets/frames/satu-meja-club/6-3.png', photos: 3, slots: [rect(57, 502, 477, 352), rect(57, 913, 477, 352), rect(57, 1327, 477, 352)] },
  { id: 'satu-7-3', name: 'Merry lace', image: '/assets/frames/satu-meja-club/7-3.png', photos: 3, slots: [rect(75, 208, 442, 283), rect(77, 620, 440, 282), rect(77, 1022, 440, 283)] },
];

export const FRAME_COLLECTIONS = [
  { id: 'satu-meja-club', name: 'Satu Meja Club', frames: SATU_MEJA_FRAMES },
  { id: 'gicis-birthday', name: "Gici's Birthday", frames: FRAMES },
];

export const BACKGROUNDS = ['12', '13', '14', '15', '16'].map((id) => ({ id, image: `/assets/backgrounds/${id}.png` }));
