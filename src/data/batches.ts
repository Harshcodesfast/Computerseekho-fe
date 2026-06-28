// Mock batch and placement data — in production, fetched from backend API
export interface Student {
  name: string;
  company: string;
}

export interface Batch {
  id: string;
  courseType: string; // "PG-DAC" or "PG-DBDA"
  name: string;
  color: string;
  placementPercentage: number;
  students: Student[];
}

export const batches: Batch[] = [
  // PG-DAC Batches
  {
    id: "dac-may-2021",
    courseType: "PG-DAC",
    name: "e-DAC May 2021",
    color: "#e74c3c",
    placementPercentage: 100,
    students: [
      { name: "Rahul Sharma", company: "Capgemini" },
      { name: "Priya Deshmukh", company: "Atos Worldline" },
      { name: "Amit Kulkarni", company: "BNP Paribas" },
      { name: "Sneha Patil", company: "Tata Power" },
      { name: "Vikram Singh", company: "NSE" },
      { name: "Ananya Joshi", company: "Financial Technologies" },
      { name: "Rohan Mehta", company: "Cybage" },
      { name: "Kavita Nair", company: "InfrasoftTech" },
    ],
  },
  {
    id: "dac-nov-2020",
    courseType: "PG-DAC",
    name: "e-DAC November 2020",
    color: "#3498db",
    placementPercentage: 98,
    students: [
      { name: "Suresh Reddy", company: "OnMobile" },
      { name: "Meera Iyer", company: "Mindstix" },
      { name: "Arjun Patel", company: "Carwale" },
      { name: "Deepika Rao", company: "HHOC" },
      { name: "Nikhil Jain", company: "63 Moons" },
      { name: "Pooja Gupta", company: "Hopscotch" },
      { name: "Sanjay Verma", company: "CC Avenue" },
      { name: "Ritu Agarwal", company: "NeoSOFT" },
    ],
  },
  {
    id: "dac-may-2020",
    courseType: "PG-DAC",
    name: "e-DAC May 2020",
    color: "#2ecc71",
    placementPercentage: 95,
    students: [
      { name: "Kiran Bhat", company: "ROLTA" },
      { name: "Nisha Tiwari", company: "Prorigo" },
      { name: "Aditya Saxena", company: "Altair" },
      { name: "Swati Mishra", company: "Intellect" },
      { name: "Manish Kumar", company: "LearningMate" },
      { name: "Pallavi Das", company: "Logixal" },
      { name: "Rajesh Nambiar", company: "VARA" },
      { name: "Tanvi Bhosale", company: "Simeio" },
    ],
  },
  // PG-DBDA Batches
  {
    id: "dbda-may-2021",
    courseType: "PG-DBDA",
    name: "DBDA May 2021",
    color: "#9b59b6",
    placementPercentage: 100,
    students: [
      { name: "Akash Tripathi", company: "Quantiphi" },
      { name: "Divya Menon", company: "GreenPoint" },
      { name: "Harsh Pandey", company: "Capgemini" },
      { name: "Isha Khanna", company: "BNP Paribas" },
      { name: "Jatin Malhotra", company: "Concerto" },
      { name: "Lavanya Sundaram", company: "Altair" },
      { name: "Mohit Aggarwal", company: "Atos Worldline" },
      { name: "Neha Sharma", company: "NSE" },
    ],
  },
  {
    id: "dbda-nov-2020",
    courseType: "PG-DBDA",
    name: "DBDA November 2020",
    color: "#e67e22",
    placementPercentage: 97,
    students: [
      { name: "Om Prakash Yadav", company: "Financial Technologies" },
      { name: "Prachi Dubey", company: "Cybage" },
      { name: "Raghav Sinha", company: "InfrasoftTech" },
      { name: "Sakshi Kapoor", company: "Tata Power" },
      { name: "Tushar Goel", company: "OnMobile" },
      { name: "Uma Devi", company: "Mindstix" },
      { name: "Varun Chopra", company: "Carwale" },
      { name: "Waseem Khan", company: "NeoSOFT" },
    ],
  },
  {
    id: "dbda-may-2020",
    courseType: "PG-DBDA",
    name: "DBDA May 2020",
    color: "#1abc9c",
    placementPercentage: 93,
    students: [
      { name: "Xena Lobo", company: "63 Moons" },
      { name: "Yogesh Palande", company: "CC Avenue" },
      { name: "Zara Shaikh", company: "Hopscotch" },
      { name: "Abhishek Roy", company: "ROLTA" },
      { name: "Bhavna Thakur", company: "Prorigo" },
      { name: "Chetan Marathe", company: "LearningMate" },
      { name: "Diya Fernandez", company: "VARA" },
      { name: "Eshan Basu", company: "Simeio" },
    ],
  },
];
