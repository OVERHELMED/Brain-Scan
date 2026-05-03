import { create } from 'zustand';

export const useScanStore = create((set) => ({
  // Stores the latest scan result and preview image
  latestScan: null,
  previewImage: null,
  
  setLatestScan: (scan) => set({ latestScan: scan }),
  setPreviewImage: (image) => set({ previewImage: image }),
  
  // Clears the current scan data
  clearScan: () => set({ latestScan: null, previewImage: null }),
}));
