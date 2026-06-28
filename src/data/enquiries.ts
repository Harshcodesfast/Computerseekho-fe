// Mock enquiry data — in production, managed via backend API
export interface Enquiry {
  id: number;
  enquirerName: string;
  studentName: string;
  phone: string;
  alternatePhone: string;
  email: string;
  ageGroup: string;
  course: string;
  modeOfEnquiry: string;
  enquiryDate: string;
  assignedStaff: string;
  followUpDate: string;
  remarks: string;
  status: "open" | "pending" | "closed";
}

export const initialEnquiries: Enquiry[] = [
  { id: 1001, enquirerName: "Mr. Sharma", studentName: "Aarav Sharma", phone: "9876543210", alternatePhone: "9876543211", email: "sharma@email.com", ageGroup: "College Students", course: "PG-DAC", modeOfEnquiry: "Walk-in", enquiryDate: "2025-01-15", assignedStaff: "Neeta Pawar", followUpDate: "2025-01-18", remarks: "Interested in Aug batch", status: "open" },
  { id: 1002, enquirerName: "Mrs. Patil", studentName: "Riya Patil", phone: "9876543220", alternatePhone: "", email: "patil@email.com", ageGroup: "Kids (3-6)", course: "Kiddy Keys", modeOfEnquiry: "Telephonic", enquiryDate: "2025-01-14", assignedStaff: "Rajesh Desai", followUpDate: "2025-01-17", remarks: "Wants weekend batch", status: "pending" },
  { id: 1003, enquirerName: "Vikram Singh", studentName: "Vikram Singh", phone: "9876543230", alternatePhone: "9876543231", email: "vikram@email.com", ageGroup: "Working Professionals", course: "Java Full Stack Development", modeOfEnquiry: "Online", enquiryDate: "2025-01-13", assignedStaff: "Neeta Pawar", followUpDate: "2025-01-16", remarks: "Looking for weekend classes", status: "open" },
  { id: 1004, enquirerName: "Mr. Joshi", studentName: "Pranav Joshi", phone: "9876543240", alternatePhone: "", email: "joshi@email.com", ageGroup: "College Students", course: "PG-DBDA", modeOfEnquiry: "eMail", enquiryDate: "2025-01-12", assignedStaff: "Sanjay Kulkarni", followUpDate: "2025-01-15", remarks: "Cleared C-CAT. Wants DBDA", status: "pending" },
  { id: 1005, enquirerName: "Ms. Deshmukh", studentName: "Sneha Deshmukh", phone: "9876543250", alternatePhone: "9876543251", email: "sneha@email.com", ageGroup: "College Students", course: "e-DAC", modeOfEnquiry: "Walk-in", enquiryDate: "2025-01-11", assignedStaff: "Rajesh Desai", followUpDate: "2025-01-14", remarks: "Visited campus, interested", status: "open" },
  { id: 1006, enquirerName: "Mrs. Kulkarni", studentName: "Ananya Kulkarni", phone: "9876543260", alternatePhone: "", email: "ananya@email.com", ageGroup: "School Students (7-10)", course: "Fun with Computers", modeOfEnquiry: "Telephonic", enquiryDate: "2025-01-10", assignedStaff: "Neeta Pawar", followUpDate: "2025-01-13", remarks: "Daughter in 3rd grade", status: "pending" },
  { id: 1007, enquirerName: "Rahul Mehta", studentName: "Rahul Mehta", phone: "9876543270", alternatePhone: "", email: "rahul@email.com", ageGroup: "Working Professionals", course: "Tally with GST", modeOfEnquiry: "Online", enquiryDate: "2025-01-09", assignedStaff: "Sanjay Kulkarni", followUpDate: "2025-01-12", remarks: "Accountant, needs GST module", status: "closed" },
  { id: 1008, enquirerName: "Mr. Nair", studentName: "Aditya Nair", phone: "9876543280", alternatePhone: "9876543281", email: "nair@email.com", ageGroup: "College Students", course: "PG-DAC", modeOfEnquiry: "Walk-in", enquiryDate: "2025-01-08", assignedStaff: "Rajesh Desai", followUpDate: "2025-01-11", remarks: "BE CS, wants to join immediately", status: "open" },
  { id: 1009, enquirerName: "Mrs. Iyer", studentName: "Kavya Iyer", phone: "9876543290", alternatePhone: "", email: "iyer@email.com", ageGroup: "College Students", course: "MSCIT", modeOfEnquiry: "Telephonic", enquiryDate: "2025-01-07", assignedStaff: "Neeta Pawar", followUpDate: "2025-01-10", remarks: "For government exam requirement", status: "pending" },
  { id: 1010, enquirerName: "Sanjay Gupta", studentName: "Sanjay Gupta", phone: "9876543300", alternatePhone: "", email: "sgupta@email.com", ageGroup: "Working Professionals", course: "Java Full Stack Development", modeOfEnquiry: "Online", enquiryDate: "2025-01-06", assignedStaff: "Sanjay Kulkarni", followUpDate: "2025-01-09", remarks: "3 yrs exp, wants upskilling", status: "closed" },
  { id: 1011, enquirerName: "Ms. Bhosale", studentName: "Tanvi Bhosale", phone: "9876543310", alternatePhone: "9876543311", email: "tanvi@email.com", ageGroup: "College Students", course: "PG-DBDA", modeOfEnquiry: "Walk-in", enquiryDate: "2025-01-05", assignedStaff: "Rajesh Desai", followUpDate: "2025-01-08", remarks: "MSc Statistics background", status: "open" },
  { id: 1012, enquirerName: "Mr. Reddy", studentName: "Karthik Reddy", phone: "9876543320", alternatePhone: "", email: "karthik@email.com", ageGroup: "College Students", course: "PG-DAC", modeOfEnquiry: "eMail", enquiryDate: "2025-01-04", assignedStaff: "Neeta Pawar", followUpDate: "2025-01-07", remarks: "From Hyderabad, relocating to Mumbai", status: "pending" },
];
