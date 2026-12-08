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
    canvasWidth: 1015,
    canvasHeight: 2880,
    slots: [
      { id: 1, x: 12.97, y: 12.2, width: 74.33, height: 17.4, zIndex: 1 },
      { id: 2, x: 12.97, y: 30.85, width: 74.33, height: 17.4, zIndex: 2 },
      { id: 3, x: 12.97, y: 49.5, width: 74.33, height: 17.4, zIndex: 3 },
      { id: 4, x: 12.97, y: 68.15, width: 74.33, height: 17.4, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
  {
    id: "wedding-ivory-lily",
    name: "Ivory Calla Lily",
    frameUrl: "/frames/frame-2.png",
    backgroundColor: "#FFFFFF",
    frameZIndex: 6,
    canvasWidth: 1015,
    canvasHeight: 2880,
    slots: [
      { id: 1, x: 12.97, y: 3.12, width: 74.33, height: 17.5, zIndex: 1 },
      { id: 2, x: 12.97, y: 21.87, width: 74.33, height: 17.79, zIndex: 2 },
      { id: 3, x: 12.97, y: 40.52, width: 74.33, height: 17.5, zIndex: 3 },
      { id: 4, x: 12.97, y: 58.98, width: 74.61, height: 17.69, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
  {
    id: "wedding-botanical-lace",
    name: "Botanical Lace",
    frameUrl: "/frames/frame-3.png",
    backgroundColor: "#8BA676",
    frameZIndex: 6,
    canvasWidth: 1015,
    canvasHeight: 2880,
    slots: [
      { id: 1, x: 22.11, y: 15.42, width: 72.95, height: 17.01, zIndex: 1 },
      { id: 2, x: 22.67, y: 33.58, width: 72.95, height: 17.01, zIndex: 2 },
      { id: 3, x: 22.39, y: 51.75, width: 72.39, height: 16.91, zIndex: 3 },
      { id: 4, x: 22.11, y: 69.91, width: 72.67, height: 17.01, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
  {
    id: "wedding-rustic-wood",
    name: "Rustic Wood Roses",
    frameUrl: "/frames/frame-4.png",
    backgroundColor: "#463128",
    frameZIndex: 6,
    canvasWidth: 1015,
    canvasHeight: 2880,
    slots: [
      { id: 1, x: 14.08, y: 8.19, width: 72.95, height: 17.01, zIndex: 1 },
      { id: 2, x: 14.36, y: 26.46, width: 72.39, height: 16.91, zIndex: 2 },
      { id: 3, x: 13.8, y: 44.52, width: 73.22, height: 17.01, zIndex: 3 },
      { id: 4, x: 14.36, y: 62.69, width: 72.39, height: 16.91, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
  {
    id: "wedding-burgundy-lace",
    name: "Burgundy Lace",
    frameUrl: "/frames/frame-5.png",
    backgroundColor: "#530B10",
    frameZIndex: 6,
    canvasWidth: 1015,
    canvasHeight: 2880,
    slots: [
      { id: 1, x: 4.66, y: 23.43, width: 74.33, height: 17.4, zIndex: 1 },
      { id: 2, x: 4.11, y: 41.2, width: 74.61, height: 17.5, zIndex: 2 },
      { id: 3, x: 4.11, y: 59.07, width: 74.33, height: 17.5, zIndex: 3 },
      { id: 4, x: 4.11, y: 76.94, width: 74.61, height: 17.5, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
];
