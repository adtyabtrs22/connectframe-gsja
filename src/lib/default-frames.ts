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
    canvasWidth: 677,
    canvasHeight: 1920,
    slots: [
      { id: 1, x: 13.87, y: 12.35, width: 73.1, height: 17.07, zIndex: 1 },
      { id: 2, x: 13.87, y: 31.17, width: 73.1, height: 16.78, zIndex: 2 },
      { id: 3, x: 13.87, y: 49.7, width: 73.1, height: 17.07, zIndex: 3 },
      { id: 4, x: 13.87, y: 68.23, width: 73.1, height: 17.07, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
  {
    id: "wedding-ivory-lily",
    name: "Ivory Calla Lily",
    frameUrl: "/frames/frame-2.png",
    backgroundColor: "#FFFFFF",
    frameZIndex: 6,
    canvasWidth: 677,
    canvasHeight: 1920,
    slots: [
      { id: 1, x: 13.03, y: 3.23, width: 73.93, height: 17.36, zIndex: 1 },
      { id: 2, x: 13.03, y: 20.58, width: 73.93, height: 18.84, zIndex: 2 },
      { id: 3, x: 13.03, y: 40.58, width: 73.93, height: 17.36, zIndex: 3 },
      { id: 4, x: 13.87, y: 59.41, width: 73.1, height: 17.07, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
  {
    id: "wedding-botanical-lace",
    name: "Botanical Lace",
    frameUrl: "/frames/frame-3.png",
    backgroundColor: "#8BA676",
    frameZIndex: 6,
    canvasWidth: 677,
    canvasHeight: 1920,
    slots: [
      { id: 1, x: 23.03, y: 15.58, width: 71.43, height: 16.78, zIndex: 1 },
      { id: 2, x: 23.03, y: 33.82, width: 72.27, height: 16.78, zIndex: 2 },
      { id: 3, x: 23.03, y: 52.05, width: 71.43, height: 16.48, zIndex: 3 },
      { id: 4, x: 23.03, y: 69.99, width: 71.43, height: 16.78, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
  {
    id: "wedding-rustic-wood",
    name: "Rustic Wood Roses",
    frameUrl: "/frames/frame-4.png",
    backgroundColor: "#463128",
    frameZIndex: 6,
    canvasWidth: 677,
    canvasHeight: 1920,
    slots: [
      { id: 1, x: 14.7, y: 8.23, width: 72.27, height: 16.78, zIndex: 1 },
      { id: 2, x: 14.7, y: 26.46, width: 72.27, height: 16.78, zIndex: 2 },
      { id: 3, x: 14.7, y: 44.7, width: 72.27, height: 16.78, zIndex: 3 },
      { id: 4, x: 14.7, y: 62.94, width: 71.43, height: 16.48, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
  {
    id: "wedding-burgundy-lace",
    name: "Burgundy Lace",
    frameUrl: "/frames/frame-5.png",
    backgroundColor: "#530B10",
    frameZIndex: 6,
    canvasWidth: 677,
    canvasHeight: 1920,
    slots: [
      { id: 1, x: 5.53, y: 23.52, width: 73.1, height: 17.07, zIndex: 1 },
      { id: 2, x: 4.7, y: 41.46, width: 73.1, height: 17.07, zIndex: 2 },
      { id: 3, x: 4.7, y: 59.41, width: 73.1, height: 17.07, zIndex: 3 },
      { id: 4, x: 4.7, y: 77.05, width: 73.1, height: 17.07, zIndex: 4 },
    ],
    isBuiltIn: true,
  },
];
