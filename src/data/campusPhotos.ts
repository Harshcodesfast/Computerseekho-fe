// Mock campus photos data — in production, fetched from backend API
export interface CampusPhoto {
  id: number;
  caption: string;
  category: string;
  color: string;
}

export const campusPhotos: CampusPhoto[] = [
  { id: 1, caption: "Annual Day Celebrations 2024", category: "Celebrations", color: "#e74c3c" },
  { id: 2, caption: "Advanced Java Lab Session", category: "Lab Sessions", color: "#3498db" },
  { id: 3, caption: "Guest Lecture by Industry Expert", category: "Guest Lectures", color: "#2ecc71" },
  { id: 4, caption: "Republic Day Flag Hoisting", category: "Celebrations", color: "#f39c12" },
  { id: 5, caption: "Data Science Workshop", category: "Lab Sessions", color: "#9b59b6" },
  { id: 6, caption: "Campus Placement Drive", category: "Events", color: "#1abc9c" },
  { id: 7, caption: "Hackathon 2024 Winners", category: "Events", color: "#e67e22" },
  { id: 8, caption: "Cloud Computing Seminar", category: "Guest Lectures", color: "#34495e" },
];
