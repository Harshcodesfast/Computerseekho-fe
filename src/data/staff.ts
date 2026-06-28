// Mock staff data — in production, fetched from backend API
export interface Staff {
  id: number;
  name: string;
  username: string;
  role: string;
}

export const staff: Staff[] = [
  { id: 1, name: "Neeta Pawar", username: "neeta", role: "Counselor" },
  { id: 2, name: "Rajesh Desai", username: "rajesh", role: "Counselor" },
  { id: 3, name: "Sanjay Kulkarni", username: "sanjay", role: "Senior Counselor" },
];
