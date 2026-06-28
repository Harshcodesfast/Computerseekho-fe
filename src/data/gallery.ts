// Mock kids project gallery data — in production, fetched from backend API
export interface KidsProject {
  id: number;
  title: string;
  studentName: string;
  age: number;
  grade: string;
  category: string;
  technology: string;
  description: string;
  color: string;
}

export const kidsProjects: KidsProject[] = [
  { id: 1, title: "My Solar System", studentName: "Aarav Sharma", age: 8, grade: "3rd", category: "Science", technology: "Scratch", description: "An interactive solar system model built with Scratch showing planet orbits and sizes.", color: "#3498db" },
  { id: 2, title: "Rainbow Butterfly", studentName: "Riya Patil", age: 5, grade: "KG", category: "Drawing", technology: "MS Paint", description: "A colorful butterfly drawing created using shapes and fill tools in MS Paint.", color: "#e74c3c" },
  { id: 3, title: "Paper Robot", studentName: "Pranav Joshi", age: 7, grade: "2nd", category: "Craft", technology: "Paper Craft", description: "A 3D robot made from recycled paper and cardboard with movable arms.", color: "#2ecc71" },
  { id: 4, title: "Animal Quiz Game", studentName: "Sneha Deshmukh", age: 9, grade: "4th", category: "Coding", technology: "Scratch", description: "An interactive quiz game about animals with scoring and sound effects.", color: "#9b59b6" },
  { id: 5, title: "My Family Portrait", studentName: "Ananya Kulkarni", age: 4, grade: "Nursery", category: "Drawing", technology: "Crayons & Paper", description: "A beautiful family portrait drawn with crayons showing each family member.", color: "#f39c12" },
  { id: 6, title: "Volcano Eruption", studentName: "Aditya Nair", age: 10, grade: "5th", category: "Science", technology: "Model + Scratch", description: "A physical volcano model with an accompanying Scratch animation of eruption.", color: "#e67e22" },
  { id: 7, title: "Calculator App", studentName: "Kavya Iyer", age: 9, grade: "4th", category: "Coding", technology: "Scratch", description: "A simple calculator application built in Scratch that performs basic arithmetic.", color: "#1abc9c" },
  { id: 8, title: "Paper Flower Bouquet", studentName: "Tanvi Bhosale", age: 6, grade: "1st", category: "Craft", technology: "Origami", description: "A beautiful bouquet of origami flowers in different colors and sizes.", color: "#e91e63" },
  { id: 9, title: "Space Invaders", studentName: "Karthik Reddy", age: 10, grade: "5th", category: "Coding", technology: "Scratch", description: "A classic space invaders game clone with multiple levels and high score tracking.", color: "#673ab7" },
  { id: 10, title: "Ocean World", studentName: "Priya Mehta", age: 5, grade: "KG", category: "Drawing", technology: "MS Paint", description: "An underwater scene with fish, coral, and a treasure chest drawn in MS Paint.", color: "#00bcd4" },
];
