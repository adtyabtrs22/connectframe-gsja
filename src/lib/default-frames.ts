import { FrameTemplate, PhotoSlot } from "@/types/photobooth";

export const DEFAULT_4_SLOTS: PhotoSlot[] = [
  { id: 1, x: 8, y: 6, width: 84, height: 19, zIndex: 2 },
  { id: 2, x: 8, y: 27, width: 84, height: 19, zIndex: 3 },
  { id: 3, x: 8, y: 48, width: 84, height: 19, zIndex: 4 },
  { id: 4, x: 8, y: 69, width: 84, height: 19, zIndex: 5 },
];

export const DEFAULT_8_SLOTS: PhotoSlot[] = [
  // Kolom kiri (1-4)
  { id: 1, x: 5, y: 7, width: 42, height: 18, zIndex: 2 },
  { id: 2, x: 5, y: 27, width: 42, height: 18, zIndex: 3 },
  { id: 3, x: 5, y: 47, width: 42, height: 18, zIndex: 4 },
  { id: 4, x: 5, y: 67, width: 42, height: 18, zIndex: 5 },
  // Kolom kanan (5-8, urutan pose diacak)
  { id: 5, x: 53, y: 7, width: 42, height: 18, zIndex: 6 },
  { id: 6, x: 53, y: 27, width: 42, height: 18, zIndex: 7 },
  { id: 7, x: 53, y: 47, width: 42, height: 18, zIndex: 8 },
  { id: 8, x: 53, y: 67, width: 42, height: 18, zIndex: 9 },
];

export const BUILT_IN_FRAMES: FrameTemplate[] = [
  {
    id: "wedding-sage-wax",
    name: "Sage Wax Seal",
    frameUrl: "/frames/frame-1.png",
    backgroundColor: "#2D4436",
    frameZIndex: 6,
    canvasWidth: 1018,
    canvasHeight: 2880,
    slots: [
      { id: 1, x: 13.06, y: 12.2, width: 73.88, height: 17.4, zIndex: 1 },
      { id: 2, x: 13.06, y: 30.8, width: 73.88, height: 17.4, zIndex: 2 },
      { id: 3, x: 13.06, y: 49.6, width: 73.88, height: 17.2, zIndex: 3 },
      { id: 4, x: 13.06, y: 68.2, width: 73.88, height: 17.4, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
  {
    id: "wedding-ivory-lily",
    name: "Ivory Calla Lily",
    frameUrl: "/frames/frame-2.png",
    backgroundColor: "#FFFFFF",
    frameZIndex: 6,
    canvasWidth: 1018,
    canvasHeight: 2880,
    slots: [
      { id: 1, x: 13.06, y: 3.2, width: 73.88, height: 17.4, zIndex: 1 },
      { id: 2, x: 13.06, y: 21.4, width: 73.88, height: 18, zIndex: 2 },
      { id: 3, x: 13.06, y: 40.6, width: 73.88, height: 17.4, zIndex: 3 },
      { id: 4, x: 13.06, y: 58.6, width: 74.45, height: 18, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
  {
    id: "wedding-botanical-lace",
    name: "Botanical Lace",
    frameUrl: "/frames/frame-3.png",
    backgroundColor: "#8BA676",
    frameZIndex: 6,
    canvasWidth: 1018,
    canvasHeight: 2880,
    slots: [
      { id: 1, x: 22.1, y: 15.4, width: 72.75, height: 17, zIndex: 1 },
      { id: 2, x: 22.66, y: 33.6, width: 72.19, height: 17, zIndex: 2 },
      { id: 3, x: 22.1, y: 51.8, width: 72.75, height: 17, zIndex: 3 },
      { id: 4, x: 22.1, y: 70, width: 72.75, height: 16.8, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
  {
    id: "wedding-rustic-wood",
    name: "Rustic Wood Roses",
    frameUrl: "/frames/frame-4.png",
    backgroundColor: "#463128",
    frameZIndex: 6,
    canvasWidth: 1018,
    canvasHeight: 2880,
    slots: [
      { id: 1, x: 14.19, y: 8.2, width: 72.19, height: 17, zIndex: 1 },
      { id: 2, x: 14.19, y: 26.4, width: 72.19, height: 17, zIndex: 2 },
      { id: 3, x: 14.19, y: 44.6, width: 72.19, height: 16.8, zIndex: 3 },
      { id: 4, x: 14.19, y: 62.6, width: 72.19, height: 17.6, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
  {
    id: "wedding-burgundy-lace",
    name: "Burgundy Lace",
    frameUrl: "/frames/frame-5.png",
    backgroundColor: "#530B10",
    frameZIndex: 6,
    canvasWidth: 1018,
    canvasHeight: 2880,
    slots: [
      { id: 1, x: 5.15, y: 23.4, width: 73.32, height: 17.4, zIndex: 1 },
      { id: 2, x: 4.58, y: 41.2, width: 73.32, height: 17.4, zIndex: 2 },
      { id: 3, x: 4.58, y: 59.2, width: 73.32, height: 17.4, zIndex: 3 },
      { id: 4, x: 4.58, y: 77, width: 73.32, height: 17.4, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
];
