// Mock faculty data — in production, fetched from backend API
export interface Faculty {
  id: number;
  name: string;
  designation: string;
  specialization: string;
  active: boolean;
  color: string;
}

export const faculty: Faculty[] = [
  { id: 1, name: "Prof. Rajesh Kulkarni", designation: "Senior Faculty", specialization: "Java, Spring Boot, Microservices", active: true, color: "#c0392b" },
  { id: 2, name: "Prof. Anita Deshmukh", designation: "Faculty", specialization: "Data Science, Python, Machine Learning", active: true, color: "#2980b9" },
  { id: 3, name: "Prof. Sunil Patil", designation: "Senior Faculty", specialization: ".NET, C#, Azure", active: true, color: "#27ae60" },
  { id: 4, name: "Prof. Meera Nair", designation: "Faculty", specialization: "Web Technologies, React, Node.js", active: true, color: "#8e44ad" },
  { id: 5, name: "Prof. Vikram Joshi", designation: "Visiting Faculty", specialization: "Big Data, Hadoop, Spark", active: true, color: "#e67e22" },
  { id: 6, name: "Prof. Deepak Sharma", designation: "Former Faculty", specialization: "Database Administration, SQL", active: false, color: "#95a5a6" },
];
