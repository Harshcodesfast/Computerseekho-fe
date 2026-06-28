// Mock announcement data — in production, fetched from backend API
export interface Announcement {
  id: number;
  text: string;
  expiryDate: string;
  active: boolean;
}

export const announcements: Announcement[] = [
  { id: 1, text: "🎉 100% Placements for e-DAC May 2021 batch!", expiryDate: "2025-12-31", active: true },
  { id: 2, text: "📚 New PG-DAC batch starting August 2025 — Register Now!", expiryDate: "2025-08-01", active: true },
  { id: 3, text: "🏆 SMVITA awarded Best Training Center by C-DAC ACTS", expiryDate: "2025-12-31", active: true },
  { id: 4, text: "👨‍💻 Free Demo Classes every Saturday — Walk-in Welcome!", expiryDate: "2025-12-31", active: true },
  { id: 5, text: "🎓 Kids Summer Camp 2025 — Kiddy Keys & Fun with Computers — Enroll Now!", expiryDate: "2025-06-30", active: true },
];
